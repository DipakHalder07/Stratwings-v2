import mysql, { type Pool, type ResultSetHeader, type RowDataPacket } from "mysql2/promise";
import type {
  AgencyCareerApplication,
  AgencyLead,
  AgencyStoreData,
  ApplicationStatus,
  BookingStatus,
  DevSiteComment,
  DevSiteLike,
  DiscoveryBooking,
  LeadStatus,
  WidgetSettings,
  WorkLikeEntry,
} from "@/lib/agency/store";

declare global {
  var __stratwingsMysqlPool: Pool | undefined;
  var __stratwingsMysqlSchemaReady: Promise<void> | undefined;
}

/** `DATABASE_URL` is the name Hostinger's database wizard uses. */
function getMysqlUrl(): string | undefined {
  const url = process.env.MYSQL_URL?.trim() || process.env.DATABASE_URL?.trim();
  return url?.startsWith("mysql://") ? url : undefined;
}

export function isMysqlConfigured(): boolean {
  const url = getMysqlUrl();
  if (url) return true;
  const db = process.env.MYSQL_DATABASE?.trim();
  const user = process.env.MYSQL_USER?.trim();
  return Boolean(db && user);
}

function getPool(): Pool {
  if (globalThis.__stratwingsMysqlPool) {
    return globalThis.__stratwingsMysqlPool;
  }

  const url = getMysqlUrl();
  const useSsl = process.env.MYSQL_SSL === "true";

  const pool = url
    ? mysql.createPool({
        uri: url,
        waitForConnections: true,
        connectionLimit: 10,
        queueLimit: 0,
        charset: "utf8mb4",
      })
    : mysql.createPool({
        host: process.env.MYSQL_HOST?.trim() || "127.0.0.1",
        port: Number(process.env.MYSQL_PORT || "3306"),
        user: process.env.MYSQL_USER?.trim() || "",
        password: process.env.MYSQL_PASSWORD ?? "",
        database: process.env.MYSQL_DATABASE?.trim() || "",
        waitForConnections: true,
        connectionLimit: 10,
        queueLimit: 0,
        charset: "utf8mb4",
        ...(useSsl ? { ssl: { rejectUnauthorized: true } } : {}),
      });

  globalThis.__stratwingsMysqlPool = pool;
  return pool;
}

async function ensureSchema(
  defaultSettings: WidgetSettings,
  seedFactory: () => AgencyStoreData
): Promise<Pool> {
  const pool = getPool();

  if (!globalThis.__stratwingsMysqlSchemaReady) {
    globalThis.__stratwingsMysqlSchemaReady = (async () => {
      await pool.execute(`
        CREATE TABLE IF NOT EXISTS sw_bookings (
          id VARCHAR(64) NOT NULL PRIMARY KEY,
          name VARCHAR(160) NOT NULL,
          email VARCHAR(190) NOT NULL,
          phone VARCHAR(48) NOT NULL,
          company VARCHAR(190) NOT NULL DEFAULT '',
          date_iso VARCHAR(16) NOT NULL,
          date_label VARCHAR(64) NOT NULL,
          time_slot VARCHAR(40) NOT NULL,
          notes TEXT NOT NULL,
          status ENUM('scheduled', 'completed', 'rescheduled', 'cancelled') NOT NULL DEFAULT 'scheduled',
          source ENUM('widget', 'manual') NOT NULL DEFAULT 'widget',
          created_at VARCHAR(40) NOT NULL,
          INDEX idx_sw_bookings_date (date_iso),
          INDEX idx_sw_bookings_created (created_at)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
      `);

      await pool.execute(`
        CREATE TABLE IF NOT EXISTS sw_leads (
          id VARCHAR(64) NOT NULL PRIMARY KEY,
          name VARCHAR(160) NOT NULL,
          email VARCHAR(190) NOT NULL,
          phone VARCHAR(48) NOT NULL,
          company VARCHAR(190) NOT NULL,
          industry VARCHAR(120) NOT NULL DEFAULT '',
          service VARCHAR(160) NOT NULL DEFAULT '',
          budget VARCHAR(80) NOT NULL DEFAULT '',
          message TEXT NOT NULL,
          status ENUM('new', 'contacted', 'proposal', 'won', 'lost') NOT NULL DEFAULT 'new',
          created_at VARCHAR(40) NOT NULL,
          INDEX idx_sw_leads_status (status),
          INDEX idx_sw_leads_created (created_at)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
      `);

      await pool.execute(`
        CREATE TABLE IF NOT EXISTS sw_applications (
          id VARCHAR(64) NOT NULL PRIMARY KEY,
          role VARCHAR(160) NOT NULL,
          name VARCHAR(160) NOT NULL,
          email VARCHAR(190) NOT NULL,
          phone VARCHAR(48) NOT NULL DEFAULT '',
          location VARCHAR(120) NOT NULL DEFAULT 'Siliguri',
          portfolio_url VARCHAR(255) NOT NULL DEFAULT '',
          resume_name VARCHAR(255) NOT NULL DEFAULT '',
          note TEXT NOT NULL,
          status ENUM('new', 'shortlisted', 'interview', 'hired', 'archived') NOT NULL DEFAULT 'new',
          created_at VARCHAR(40) NOT NULL,
          INDEX idx_sw_applications_status (status),
          INDEX idx_sw_applications_created (created_at)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
      `);

      await pool.execute(`
        CREATE TABLE IF NOT EXISTS sw_dev_likes (
          id VARCHAR(64) NOT NULL PRIMARY KEY,
          visitor_id VARCHAR(120) NOT NULL,
          created_at VARCHAR(40) NOT NULL,
          UNIQUE KEY uq_sw_dev_likes_visitor (visitor_id),
          INDEX idx_sw_dev_likes_created (created_at)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
      `);

      await pool.execute(`
        CREATE TABLE IF NOT EXISTS sw_dev_comments (
          id VARCHAR(64) NOT NULL PRIMARY KEY,
          name VARCHAR(120) NOT NULL DEFAULT 'Anonymous',
          comment TEXT NOT NULL,
          created_at VARCHAR(40) NOT NULL,
          INDEX idx_sw_dev_comments_created (created_at)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
      `);

      await pool.execute(`
        CREATE TABLE IF NOT EXISTS sw_work_likes (
          id VARCHAR(64) NOT NULL PRIMARY KEY,
          item_id VARCHAR(160) NOT NULL,
          item_title VARCHAR(255) NOT NULL,
          item_tag VARCHAR(120) NOT NULL DEFAULT '',
          item_kind ENUM('video', 'photo', 'website') NOT NULL DEFAULT 'video',
          visitor_id VARCHAR(120) NOT NULL,
          created_at VARCHAR(40) NOT NULL,
          UNIQUE KEY uq_sw_work_likes_item_visitor (item_id, visitor_id),
          INDEX idx_sw_work_likes_item (item_id),
          INDEX idx_sw_work_likes_created (created_at)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
      `);

      await pool.execute(`
        CREATE TABLE IF NOT EXISTS sw_widget_settings (
          id TINYINT UNSIGNED NOT NULL PRIMARY KEY,
          enabled TINYINT(1) NOT NULL DEFAULT 1,
          host_name VARCHAR(120) NOT NULL,
          host_role VARCHAR(120) NOT NULL,
          headline VARCHAR(190) NOT NULL,
          subtitle TEXT NOT NULL,
          cta_label VARCHAR(80) NOT NULL,
          cal_url VARCHAR(255) NOT NULL,
          time_slots_json TEXT NOT NULL
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
      `);

      // Seed initial settings + starter records ONLY on brand-new DB
      const [existingSettings] = await pool.query<RowDataPacket[]>(
        "SELECT id FROM sw_widget_settings WHERE id = 1 LIMIT 1"
      );

      if (existingSettings.length === 0) {
        const seed = seedFactory();
        await pool.execute(
          `INSERT INTO sw_widget_settings
           (id, enabled, host_name, host_role, headline, subtitle, cta_label, cal_url, time_slots_json)
           VALUES (1, ?, ?, ?, ?, ?, ?, ?, ?)`,
          [
            defaultSettings.enabled ? 1 : 0,
            defaultSettings.hostName,
            defaultSettings.hostRole,
            defaultSettings.headline,
            defaultSettings.subtitle,
            defaultSettings.ctaLabel,
            defaultSettings.calUrl,
            JSON.stringify(defaultSettings.timeSlots),
          ]
        );

        for (const b of seed.bookings) {
          await pool.execute(
            `INSERT IGNORE INTO sw_bookings
             (id, name, email, phone, company, date_iso, date_label, time_slot, notes, status, source, created_at)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [
              b.id,
              b.name,
              b.email,
              b.phone,
              b.company,
              b.dateIso,
              b.dateLabel,
              b.timeSlot,
              b.notes,
              b.status,
              b.source,
              b.createdAt,
            ]
          );
        }

        for (const l of seed.leads) {
          await pool.execute(
            `INSERT IGNORE INTO sw_leads
             (id, name, email, phone, company, industry, service, budget, message, status, created_at)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [
              l.id,
              l.name,
              l.email,
              l.phone,
              l.company,
              l.industry,
              l.service,
              l.budget,
              l.message,
              l.status,
              l.createdAt,
            ]
          );
        }

        for (const ap of seed.applications) {
          await pool.execute(
            `INSERT IGNORE INTO sw_applications
             (id, role, name, email, phone, location, portfolio_url, resume_name, note, status, created_at)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [
              ap.id,
              ap.role,
              ap.name,
              ap.email,
              ap.phone,
              ap.location,
              ap.portfolioUrl,
              ap.resumeName,
              ap.note,
              ap.status,
              ap.createdAt,
            ]
          );
        }
      }
    })().catch((err) => {
      globalThis.__stratwingsMysqlSchemaReady = undefined;
      throw err;
    });
  }

  await globalThis.__stratwingsMysqlSchemaReady;
  return pool;
}

interface BookingRow extends RowDataPacket {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  date_iso: string;
  date_label: string;
  time_slot: string;
  notes: string;
  status: BookingStatus;
  source: "widget" | "manual";
  created_at: string;
}

interface LeadRow extends RowDataPacket {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  industry: string;
  service: string;
  budget: string;
  message: string;
  status: LeadStatus;
  created_at: string;
}

interface ApplicationRow extends RowDataPacket {
  id: string;
  role: string;
  name: string;
  email: string;
  phone: string;
  location: string;
  portfolio_url: string;
  resume_name: string;
  note: string;
  status: ApplicationStatus;
  created_at: string;
}

interface DevLikeRow extends RowDataPacket {
  id: string;
  visitor_id: string;
  created_at: string;
}

interface DevCommentRow extends RowDataPacket {
  id: string;
  name: string;
  comment: string;
  created_at: string;
}

interface WorkLikeRow extends RowDataPacket {
  id: string;
  item_id: string;
  item_title: string;
  item_tag: string;
  item_kind: "video" | "photo" | "website";
  visitor_id: string;
  created_at: string;
}

interface SettingsRow extends RowDataPacket {
  enabled: number;
  host_name: string;
  host_role: string;
  headline: string;
  subtitle: string;
  cta_label: string;
  cal_url: string;
  time_slots_json: string;
}

export async function mysqlReadAgencyStore(
  defaultSettings: WidgetSettings,
  seedFactory: () => AgencyStoreData
): Promise<AgencyStoreData> {
  const pool = await ensureSchema(defaultSettings, seedFactory);

  const [
    [bookingRows],
    [leadRows],
    [appRows],
    [devLikeRows],
    [devCommentRows],
    [workLikeRows],
    [settingsRows],
  ] = await Promise.all([
    pool.query<BookingRow[]>("SELECT * FROM sw_bookings ORDER BY created_at DESC"),
    pool.query<LeadRow[]>("SELECT * FROM sw_leads ORDER BY created_at DESC"),
    pool.query<ApplicationRow[]>("SELECT * FROM sw_applications ORDER BY created_at DESC"),
    pool.query<DevLikeRow[]>("SELECT * FROM sw_dev_likes ORDER BY created_at DESC"),
    pool.query<DevCommentRow[]>("SELECT * FROM sw_dev_comments ORDER BY created_at DESC"),
    pool.query<WorkLikeRow[]>("SELECT * FROM sw_work_likes ORDER BY created_at DESC"),
    pool.query<SettingsRow[]>("SELECT * FROM sw_widget_settings WHERE id = 1 LIMIT 1"),
  ]);

  const sRow = settingsRows[0];
  let parsedSlots = defaultSettings.timeSlots;
  if (sRow?.time_slots_json) {
    try {
      const arr = JSON.parse(sRow.time_slots_json) as unknown;
      if (Array.isArray(arr) && arr.length > 0) {
        parsedSlots = arr.map((item) => String(item));
      }
    } catch {
      parsedSlots = defaultSettings.timeSlots;
    }
  }

  return {
    bookings: bookingRows.map((r) => ({
      id: r.id,
      name: r.name,
      email: r.email,
      phone: r.phone,
      company: r.company,
      dateIso: r.date_iso,
      dateLabel: r.date_label,
      timeSlot: r.time_slot,
      notes: r.notes,
      status: r.status,
      source: r.source,
      createdAt: r.created_at,
    })),
    leads: leadRows.map((r) => ({
      id: r.id,
      name: r.name,
      email: r.email,
      phone: r.phone,
      company: r.company,
      industry: r.industry,
      service: r.service,
      budget: r.budget,
      message: r.message,
      status: r.status,
      createdAt: r.created_at,
    })),
    applications: appRows.map((r) => ({
      id: r.id,
      role: r.role,
      name: r.name,
      email: r.email,
      phone: r.phone,
      location: r.location,
      portfolioUrl: r.portfolio_url,
      resumeName: r.resume_name,
      note: r.note,
      status: r.status,
      createdAt: r.created_at,
    })),
    devLikes: devLikeRows.map((r) => ({
      id: r.id,
      visitorId: r.visitor_id,
      createdAt: r.created_at,
    })),
    devComments: devCommentRows.map((r) => ({
      id: r.id,
      name: r.name,
      comment: r.comment,
      createdAt: r.created_at,
    })),
    workLikes: workLikeRows.map((r) => ({
      id: r.id,
      itemId: r.item_id,
      itemTitle: r.item_title,
      itemTag: r.item_tag,
      itemKind: r.item_kind,
      visitorId: r.visitor_id,
      createdAt: r.created_at,
    })),
    settings: sRow
      ? {
          enabled: Boolean(sRow.enabled),
          hostName: sRow.host_name,
          hostRole: sRow.host_role,
          headline: sRow.headline,
          subtitle: sRow.subtitle,
          ctaLabel: sRow.cta_label,
          calUrl: sRow.cal_url,
          timeSlots: parsedSlots,
        }
      : defaultSettings,
  };
}

export async function mysqlInsertBooking(
  entry: DiscoveryBooking,
  defaultSettings: WidgetSettings,
  seedFactory: () => AgencyStoreData
): Promise<void> {
  const pool = await ensureSchema(defaultSettings, seedFactory);
  await pool.execute(
    `INSERT INTO sw_bookings
     (id, name, email, phone, company, date_iso, date_label, time_slot, notes, status, source, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      entry.id,
      entry.name,
      entry.email,
      entry.phone,
      entry.company,
      entry.dateIso,
      entry.dateLabel,
      entry.timeSlot,
      entry.notes,
      entry.status,
      entry.source,
      entry.createdAt,
    ]
  );
}

/** Updates the row `matchId` for reschedules/cancellations, inserting `entry` when it is not stored yet. */
export async function mysqlSyncCalBooking(
  entry: DiscoveryBooking,
  matchId: string,
  defaultSettings: WidgetSettings,
  seedFactory: () => AgencyStoreData
): Promise<void> {
  const pool = await ensureSchema(defaultSettings, seedFactory);

  if (entry.status !== "scheduled") {
    const [result] =
      entry.status === "rescheduled"
        ? await pool.execute<ResultSetHeader>(
            `UPDATE sw_bookings
             SET id = ?, date_iso = ?, date_label = ?, time_slot = ?, status = ?
             WHERE id = ?`,
            [entry.id, entry.dateIso, entry.dateLabel, entry.timeSlot, entry.status, matchId]
          )
        : await pool.execute<ResultSetHeader>(
            "UPDATE sw_bookings SET status = ? WHERE id = ?",
            [entry.status, matchId]
          );
    if (result.affectedRows > 0) return;
  }

  await pool.execute(
    `INSERT INTO sw_bookings
     (id, name, email, phone, company, date_iso, date_label, time_slot, notes, status, source, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
     ON DUPLICATE KEY UPDATE id = id`,
    [
      entry.id,
      entry.name,
      entry.email,
      entry.phone,
      entry.company,
      entry.dateIso,
      entry.dateLabel,
      entry.timeSlot,
      entry.notes,
      entry.status,
      entry.source,
      entry.createdAt,
    ]
  );
}

export async function mysqlUpdateBooking(
  id: string,
  updates: { status?: BookingStatus; notes?: string },
  defaultSettings: WidgetSettings,
  seedFactory: () => AgencyStoreData
): Promise<void> {
  const pool = await ensureSchema(defaultSettings, seedFactory);
  if (updates.status && typeof updates.notes === "string") {
    await pool.execute("UPDATE sw_bookings SET status = ?, notes = ? WHERE id = ?", [
      updates.status,
      updates.notes,
      id,
    ]);
  } else if (updates.status) {
    await pool.execute("UPDATE sw_bookings SET status = ? WHERE id = ?", [
      updates.status,
      id,
    ]);
  } else if (typeof updates.notes === "string") {
    await pool.execute("UPDATE sw_bookings SET notes = ? WHERE id = ?", [
      updates.notes,
      id,
    ]);
  }
}

export async function mysqlDeleteRecord(
  table:
    | "sw_bookings"
    | "sw_leads"
    | "sw_applications"
    | "sw_dev_likes"
    | "sw_dev_comments"
    | "sw_work_likes",
  id: string,
  defaultSettings: WidgetSettings,
  seedFactory: () => AgencyStoreData
): Promise<void> {
  const pool = await ensureSchema(defaultSettings, seedFactory);
  await pool.execute(`DELETE FROM ${table} WHERE id = ?`, [id]);
}

export async function mysqlInsertLead(
  entry: AgencyLead,
  defaultSettings: WidgetSettings,
  seedFactory: () => AgencyStoreData
): Promise<void> {
  const pool = await ensureSchema(defaultSettings, seedFactory);
  await pool.execute(
    `INSERT INTO sw_leads
     (id, name, email, phone, company, industry, service, budget, message, status, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      entry.id,
      entry.name,
      entry.email,
      entry.phone,
      entry.company,
      entry.industry,
      entry.service,
      entry.budget,
      entry.message,
      entry.status,
      entry.createdAt,
    ]
  );
}

export async function mysqlUpdateLeadStatus(
  id: string,
  status: LeadStatus,
  defaultSettings: WidgetSettings,
  seedFactory: () => AgencyStoreData
): Promise<void> {
  const pool = await ensureSchema(defaultSettings, seedFactory);
  await pool.execute("UPDATE sw_leads SET status = ? WHERE id = ?", [status, id]);
}

export async function mysqlInsertApplication(
  entry: AgencyCareerApplication,
  defaultSettings: WidgetSettings,
  seedFactory: () => AgencyStoreData
): Promise<void> {
  const pool = await ensureSchema(defaultSettings, seedFactory);
  await pool.execute(
    `INSERT INTO sw_applications
     (id, role, name, email, phone, location, portfolio_url, resume_name, note, status, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      entry.id,
      entry.role,
      entry.name,
      entry.email,
      entry.phone,
      entry.location,
      entry.portfolioUrl,
      entry.resumeName,
      entry.note,
      entry.status,
      entry.createdAt,
    ]
  );
}

export async function mysqlUpdateApplicationStatus(
  id: string,
  status: ApplicationStatus,
  defaultSettings: WidgetSettings,
  seedFactory: () => AgencyStoreData
): Promise<void> {
  const pool = await ensureSchema(defaultSettings, seedFactory);
  await pool.execute("UPDATE sw_applications SET status = ? WHERE id = ?", [
    status,
    id,
  ]);
}

export async function mysqlInsertDevLike(
  entry: DevSiteLike,
  defaultSettings: WidgetSettings,
  seedFactory: () => AgencyStoreData
): Promise<void> {
  const pool = await ensureSchema(defaultSettings, seedFactory);
  await pool.execute(
    `INSERT IGNORE INTO sw_dev_likes (id, visitor_id, created_at)
     VALUES (?, ?, ?)`,
    [entry.id, entry.visitorId, entry.createdAt]
  );
}

export async function mysqlDeleteDevLikeByVisitor(
  visitorId: string,
  defaultSettings: WidgetSettings,
  seedFactory: () => AgencyStoreData
): Promise<void> {
  const pool = await ensureSchema(defaultSettings, seedFactory);
  await pool.execute("DELETE FROM sw_dev_likes WHERE visitor_id = ?", [visitorId]);
}

export async function mysqlInsertDevComment(
  entry: DevSiteComment,
  defaultSettings: WidgetSettings,
  seedFactory: () => AgencyStoreData
): Promise<void> {
  const pool = await ensureSchema(defaultSettings, seedFactory);
  await pool.execute(
    `INSERT INTO sw_dev_comments (id, name, comment, created_at)
     VALUES (?, ?, ?, ?)`,
    [entry.id, entry.name, entry.comment, entry.createdAt]
  );
}

export async function mysqlInsertWorkLike(
  entry: WorkLikeEntry,
  defaultSettings: WidgetSettings,
  seedFactory: () => AgencyStoreData
): Promise<void> {
  const pool = await ensureSchema(defaultSettings, seedFactory);
  await pool.execute(
    `INSERT IGNORE INTO sw_work_likes
     (id, item_id, item_title, item_tag, item_kind, visitor_id, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [
      entry.id,
      entry.itemId,
      entry.itemTitle,
      entry.itemTag,
      entry.itemKind,
      entry.visitorId,
      entry.createdAt,
    ]
  );
}

export async function mysqlDeleteWorkLikeByVisitor(
  itemId: string,
  visitorId: string,
  defaultSettings: WidgetSettings,
  seedFactory: () => AgencyStoreData
): Promise<void> {
  const pool = await ensureSchema(defaultSettings, seedFactory);
  await pool.execute(
    "DELETE FROM sw_work_likes WHERE item_id = ? AND visitor_id = ?",
    [itemId, visitorId]
  );
}

export async function mysqlSaveSettings(
  settings: WidgetSettings,
  defaultSettings: WidgetSettings,
  seedFactory: () => AgencyStoreData
): Promise<void> {
  const pool = await ensureSchema(defaultSettings, seedFactory);
  await pool.execute(
    `INSERT INTO sw_widget_settings
     (id, enabled, host_name, host_role, headline, subtitle, cta_label, cal_url, time_slots_json)
     VALUES (1, ?, ?, ?, ?, ?, ?, ?, ?)
     ON DUPLICATE KEY UPDATE
       enabled = VALUES(enabled),
       host_name = VALUES(host_name),
       host_role = VALUES(host_role),
       headline = VALUES(headline),
       subtitle = VALUES(subtitle),
       cta_label = VALUES(cta_label),
       cal_url = VALUES(cal_url),
       time_slots_json = VALUES(time_slots_json)`,
    [
      settings.enabled ? 1 : 0,
      settings.hostName,
      settings.hostRole,
      settings.headline,
      settings.subtitle,
      settings.ctaLabel,
      settings.calUrl,
      JSON.stringify(settings.timeSlots),
    ]
  );
}
