-- Stratwings Agency Dashboard & Booking Widget — MySQL 8 / MariaDB Schema
-- Optional manual import for Hostinger phpMyAdmin.
-- Note: The Next.js app also auto-creates these tables automatically on first boot
-- whenever MYSQL_HOST / MYSQL_DATABASE / MYSQL_USER / MYSQL_PASSWORD are set.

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
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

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
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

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
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS sw_dev_likes (
  id VARCHAR(64) NOT NULL PRIMARY KEY,
  visitor_id VARCHAR(120) NOT NULL,
  created_at VARCHAR(40) NOT NULL,
  UNIQUE KEY uq_sw_dev_likes_visitor (visitor_id),
  INDEX idx_sw_dev_likes_created (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS sw_dev_comments (
  id VARCHAR(64) NOT NULL PRIMARY KEY,
  name VARCHAR(120) NOT NULL DEFAULT 'Anonymous',
  comment TEXT NOT NULL,
  created_at VARCHAR(40) NOT NULL,
  INDEX idx_sw_dev_comments_created (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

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
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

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
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
