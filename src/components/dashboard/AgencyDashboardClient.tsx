"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Briefcase,
  CalendarCheck,
  Check,
  Code2,
  Copy,
  Database,
  Download,
  Heart,
  LayoutDashboard,
  Lock,
  LogOut,
  Mail,
  Menu,
  MessageCircle,
  MessageSquare,
  Plus,
  RefreshCw,
  Search,
  SlidersHorizontal,
  Trash2,
  Users,
  X,
} from "lucide-react";
import { StratwingsLogo } from "@/components/brand/StratwingsLogo";
import type {
  AgencyStoreData,
  ApplicationStatus,
  BookingStatus,
  LeadStatus,
  StorageMode,
  WidgetSettings,
} from "@/lib/agency/store";

type TabId =
  | "overview"
  | "bookings"
  | "leads"
  | "applications"
  | "dev"
  | "settings";

type DevSubFilter = "all" | "comments" | "work_likes" | "site_likes";

function cleanWhatsAppDigits(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (digits.length === 10) return `91${digits}`;
  return digits;
}

function formatShortDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function toSafeHttpUrl(raw: string): string | null {
  try {
    const parsed = new URL(raw.trim());
    if (parsed.protocol === "https:" || parsed.protocol === "http:") {
      return parsed.toString();
    }
  } catch {
    // Reject malformed or non-HTTP(S) URLs
  }
  return null;
}

function sanitizeCsvCell(value: unknown): string {
  const str = String(value ?? "");
  const safe = /^[=+\-@\t\r]/.test(str) ? `'${str}` : str;
  return `"${safe.replace(/"/g, '""')}"`;
}

function downloadCsv(filename: string, rows: string[][]) {
  const csv = rows.map((r) => r.map(sanitizeCsvCell).join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export function AgencyDashboardClient() {
  const [authState, setAuthState] = React.useState<
    "checking" | "locked" | "authenticated"
  >("checking");
  const [passcode, setPasscode] = React.useState("");
  const [authError, setAuthError] = React.useState("");
  const [authSubmitting, setAuthSubmitting] = React.useState(false);

  const [data, setData] = React.useState<AgencyStoreData | null>(null);
  const [storageMode, setStorageMode] = React.useState<StorageMode>("local");
  const [loading, setLoading] = React.useState(false);
  const [activeTab, setActiveTab] = React.useState<TabId>("overview");
  const [mobileNavOpen, setMobileNavOpen] = React.useState(false);
  const [search, setSearch] = React.useState("");
  const [statusFilter, setStatusFilter] = React.useState("all");
  const [devFilter, setDevFilter] = React.useState<DevSubFilter>("all");
  const [toast, setToast] = React.useState("");
  const [copiedCal, setCopiedCal] = React.useState(false);

  // Manual booking modal state
  const [showAddBooking, setShowAddBooking] = React.useState(false);
  const [manualName, setManualName] = React.useState("");
  const [manualEmail, setManualEmail] = React.useState("");
  const [manualPhone, setManualPhone] = React.useState("");
  const [manualCompany, setManualCompany] = React.useState("");
  const [manualDate, setManualDate] = React.useState("");
  const [manualSlot, setManualSlot] = React.useState("12:00 PM");
  const [manualNotes, setManualNotes] = React.useState("");

  // Settings draft state
  const [settingsDraft, setSettingsDraft] = React.useState<WidgetSettings | null>(null);
  const [savingSettings, setSavingSettings] = React.useState(false);

  const notify = React.useCallback((message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((prev) => (prev === message ? "" : prev));
    }, 3000);
  }, []);

  const fetchDashboardData = React.useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/dashboard", { cache: "no-store" });
      if (res.status === 401) {
        setAuthState("locked");
        setLoading(false);
        return;
      }
      if (!res.ok) {
        setLoading(false);
        return;
      }
      const json = (await res.json()) as AgencyStoreData & {
        storageMode?: StorageMode;
      };
      setData({
        ...json,
        devLikes: Array.isArray(json.devLikes) ? json.devLikes : [],
        devComments: Array.isArray(json.devComments) ? json.devComments : [],
        workLikes: Array.isArray(json.workLikes) ? json.workLikes : [],
      });
      if (json.storageMode) {
        setStorageMode(json.storageMode);
      }
      setSettingsDraft(json.settings);
      setAuthState("authenticated");
    } finally {
      setLoading(false);
    }
  }, []);

  React.useEffect(() => {
    let active = true;
    void (async () => {
      try {
        const authRes = await fetch("/api/dashboard/auth", { cache: "no-store" });
        const authJson = (await authRes.json()) as { authenticated?: boolean };
        if (!active) return;
        if (!authJson.authenticated) {
          setAuthState("locked");
          return;
        }
        const res = await fetch("/api/dashboard", { cache: "no-store" });
        if (!active) return;
        if (!res.ok) {
          setAuthState("locked");
          return;
        }
        const json = (await res.json()) as AgencyStoreData & {
          storageMode?: StorageMode;
        };
        if (!active) return;
        setData({
          ...json,
          devLikes: Array.isArray(json.devLikes) ? json.devLikes : [],
          devComments: Array.isArray(json.devComments) ? json.devComments : [],
          workLikes: Array.isArray(json.workLikes) ? json.workLikes : [],
        });
        if (json.storageMode) {
          setStorageMode(json.storageMode);
        }
        setSettingsDraft(json.settings);
        setAuthState("authenticated");
      } catch {
        if (active) setAuthState("locked");
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  const handleLogin = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setAuthSubmitting(true);
    setAuthError("");
    try {
      const res = await fetch("/api/dashboard/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ passcode }),
      });
      const json = (await res.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
      } | null;

      if (!res.ok) {
        setAuthError(json?.error || "Invalid passcode.");
        setAuthSubmitting(false);
        return;
      }

      setPasscode("");
      setAuthSubmitting(false);
      await fetchDashboardData();
    } catch {
      setAuthError("Unable to reach server.");
      setAuthSubmitting(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/dashboard/auth", { method: "DELETE" });
    setData(null);
    setAuthState("locked");
  };

  const updateItemStatus = async (
    type: "booking" | "lead" | "application",
    id: string,
    status: BookingStatus | LeadStatus | ApplicationStatus
  ) => {
    const res = await fetch("/api/dashboard", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type, id, status }),
    });
    if (res.ok) {
      const json = (await res.json()) as {
        data: AgencyStoreData;
        storageMode?: StorageMode;
      };
      setData(json.data);
      if (json.storageMode) setStorageMode(json.storageMode);
      notify("Status updated");
    }
  };

  const deleteItem = async (
    type: "booking" | "lead" | "application" | "dev_like" | "dev_comment" | "work_like",
    id: string
  ) => {
    const res = await fetch("/api/dashboard", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type, id }),
    });
    if (res.ok) {
      const json = (await res.json()) as {
        data: AgencyStoreData;
        storageMode?: StorageMode;
      };
      setData(json.data);
      if (json.storageMode) setStorageMode(json.storageMode);
      notify("Record removed");
    }
  };

  const handleAddManualBooking = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!manualName.trim() || !manualEmail.trim() || !manualPhone.trim() || !manualDate) {
      return;
    }
    const parsedDate = new Date(`${manualDate}T00:00:00`);
    const dateLabel = parsedDate.toLocaleDateString("en-IN", {
      weekday: "short",
      day: "numeric",
      month: "short",
    });

    const res = await fetch("/api/dashboard", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: manualName.trim(),
        email: manualEmail.trim(),
        phone: manualPhone.trim(),
        company: manualCompany.trim(),
        dateIso: manualDate,
        dateLabel,
        timeSlot: manualSlot,
        notes: manualNotes.trim(),
      }),
    });

    if (res.ok) {
      setShowAddBooking(false);
      setManualName("");
      setManualEmail("");
      setManualPhone("");
      setManualCompany("");
      setManualNotes("");
      await fetchDashboardData();
      notify("Discovery call logged");
    }
  };

  const handleSaveSettings = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!settingsDraft) return;
    setSavingSettings(true);

    const res = await fetch("/api/dashboard", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type: "settings",
        enabled: settingsDraft.enabled,
        hostName: settingsDraft.hostName,
        hostRole: settingsDraft.hostRole,
        headline: settingsDraft.headline,
        subtitle: settingsDraft.subtitle,
        ctaLabel: settingsDraft.ctaLabel,
        calUrl: settingsDraft.calUrl,
      }),
    });
    setSavingSettings(false);
    if (res.ok) {
      const json = (await res.json()) as {
        data: AgencyStoreData;
        storageMode?: StorageMode;
      };
      setData(json.data);
      if (json.storageMode) setStorageMode(json.storageMode);
      setSettingsDraft(json.data.settings);
      notify("Widget & Cal.com settings saved");
    }
  };

  const handleExportCurrentCsv = () => {
    if (!data) return;
    if (activeTab === "bookings" || activeTab === "overview") {
      downloadCsv("stratwings-discovery-calls.csv", [
        ["Name", "Email", "Phone", "Company", "Date", "Time", "Status", "Notes"],
        ...data.bookings.map((b) => [
          b.name,
          b.email,
          b.phone,
          b.company,
          b.dateIso,
          b.timeSlot,
          b.status,
          b.notes,
        ]),
      ]);
      notify("Exported Discovery Calls CSV");
    } else if (activeTab === "leads") {
      downloadCsv("stratwings-project-leads.csv", [
        ["Name", "Email", "Phone", "Company", "Service", "Budget", "Status", "Message"],
        ...data.leads.map((l) => [
          l.name,
          l.email,
          l.phone,
          l.company,
          l.service,
          l.budget,
          l.status,
          l.message,
        ]),
      ]);
      notify("Exported Project Leads CSV");
    } else if (activeTab === "applications") {
      downloadCsv("stratwings-career-applications.csv", [
        ["Name", "Role", "Email", "Phone", "Location", "Portfolio", "Resume", "Status"],
        ...data.applications.map((a) => [
          a.name,
          a.role,
          a.email,
          a.phone,
          a.location,
          a.portfolioUrl,
          a.resumeName,
          a.status,
        ]),
      ]);
      notify("Exported Career Applications CSV");
    } else if (activeTab === "dev") {
      downloadCsv("stratwings-dev-feedback-and-likes.csv", [
        ["Type", "Name / Work Item", "Details / Tag", "Date"],
        ...data.devComments.map((c) => [
          "Site Comment",
          c.name,
          c.comment,
          formatShortDate(c.createdAt),
        ]),
        ...data.devLikes.map((l) => [
          "Site Like",
          "Dipak Halder Profile",
          l.visitorId,
          formatShortDate(l.createdAt),
        ]),
        ...data.workLikes.map((w) => [
          `Work Like (${w.itemKind})`,
          w.itemTitle,
          w.itemTag ? `#${w.itemTag}` : w.itemId,
          formatShortDate(w.createdAt),
        ]),
      ]);
      notify("Exported Dev Feedback & Likes CSV");
    }
  };

  const handleCopyCalLink = () => {
    if (!data) return;
    void navigator.clipboard.writeText(data.settings.calUrl);
    setCopiedCal(true);
    window.setTimeout(() => setCopiedCal(false), 2000);
  };

  // Checking Session
  if (authState === "checking") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F8F9FB] px-5">
        <p className="font-display text-sm font-medium text-[#66666E]">
          Loading Stratwings Workspace...
        </p>
      </div>
    );
  }

  // Passcode Login Gate
  if (authState === "locked") {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#F8F9FB] px-5 py-12 text-black">
        <div className="w-full max-w-[420px] rounded-[16px] border border-black/10 bg-white p-8 sm:p-10">
          <div className="flex items-center justify-between">
            <StratwingsLogo tone="dark" size="md" showDot={false} />
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-[8px] bg-[#F2F3F5] text-black">
              <Lock className="h-4 w-4" aria-hidden="true" />
            </span>
          </div>

          <h1 className="mt-8 font-display text-[26px] font-bold leading-tight tracking-[-0.02em] text-black">
            Agency Dashboard
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#66666E]">
            Sign in to manage Discovery Calls, project leads, career applications, website
            feedback, and Cal.com widget settings.
          </p>

          <form onSubmit={handleLogin} className="mt-7 space-y-6">
            <div>
              <label
                htmlFor="agency-passcode"
                className="block text-sm font-medium text-black"
              >
                Agency Passcode
              </label>
              <input
                id="agency-passcode"
                type="password"
                required
                autoFocus
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                placeholder="Enter passcode"
                className="mt-1.5 w-full border-b border-black/30 bg-transparent px-0 py-2.5 text-base text-black placeholder:text-black/40 focus:border-black focus:outline-none"
              />
              <p className="mt-2 text-xs text-[#66666E]">
                Session stays signed in on this browser for{" "}
                <span className="font-semibold text-black">30 days</span>.
              </p>
            </div>

            {authError ? (
              <p role="alert" className="text-sm font-medium text-[#1A47CC]">
                {authError}
              </p>
            ) : null}

            <button
              type="submit"
              disabled={authSubmitting}
              className="inline-flex h-11 w-full cursor-pointer items-center justify-center rounded-full bg-[#171717] px-6 font-display text-sm font-medium text-[#FAFAFA] hover:bg-[#262626] disabled:opacity-50"
            >
              {authSubmitting ? "Signing in..." : "Open Agency Dashboard"}
            </button>
          </form>

          <div className="mt-6 border-t border-black/10 pt-5 text-center">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#66666E] hover:text-black"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to Stratwings Website</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (!data) return null;

  const q = search.trim().toLowerCase();
  const scheduledCallsCount = data.bookings.filter((b) => b.status === "scheduled").length;
  const newLeadsCount = data.leads.filter((l) => l.status === "new").length;
  const activeApplicantsCount = data.applications.filter((a) => a.status !== "archived").length;
  const totalLikesCount = data.devLikes.length + data.workLikes.length;
  const devBadgeCount = data.devComments.length + totalLikesCount;

  const filteredBookings = data.bookings.filter((b) => {
    const matchStatus = statusFilter === "all" || b.status === statusFilter;
    const matchQuery =
      !q ||
      b.name.toLowerCase().includes(q) ||
      b.company.toLowerCase().includes(q) ||
      b.email.toLowerCase().includes(q) ||
      b.phone.toLowerCase().includes(q);
    return matchStatus && matchQuery;
  });

  const filteredLeads = data.leads.filter((l) => {
    const matchStatus = statusFilter === "all" || l.status === statusFilter;
    const matchQuery =
      !q ||
      l.name.toLowerCase().includes(q) ||
      l.company.toLowerCase().includes(q) ||
      l.service.toLowerCase().includes(q) ||
      l.email.toLowerCase().includes(q);
    return matchStatus && matchQuery;
  });

  const filteredApplications = data.applications.filter((a) => {
    const matchStatus = statusFilter === "all" || a.status === statusFilter;
    const matchQuery =
      !q ||
      a.name.toLowerCase().includes(q) ||
      a.role.toLowerCase().includes(q) ||
      a.email.toLowerCase().includes(q);
    return matchStatus && matchQuery;
  });

  const filteredDevComments = data.devComments.filter((c) => {
    if (!q) return true;
    return (
      c.name.toLowerCase().includes(q) ||
      c.comment.toLowerCase().includes(q)
    );
  });

  const filteredWorkLikes = data.workLikes.filter((w) => {
    if (!q) return true;
    return (
      w.itemTitle.toLowerCase().includes(q) ||
      w.itemTag.toLowerCase().includes(q) ||
      w.itemKind.toLowerCase().includes(q)
    );
  });

  const workLikeSummaries = Array.from(
    filteredWorkLikes.reduce<
      Map<
        string,
        {
          itemId: string;
          itemTitle: string;
          itemTag: string;
          itemKind: "video" | "photo" | "website";
          count: number;
          lastLikedAt: string;
        }
      >
    >((acc, entry) => {
      const existing = acc.get(entry.itemId);
      if (existing) {
        existing.count += 1;
        if (entry.createdAt > existing.lastLikedAt) {
          existing.lastLikedAt = entry.createdAt;
        }
      } else {
        acc.set(entry.itemId, {
          itemId: entry.itemId,
          itemTitle: entry.itemTitle,
          itemTag: entry.itemTag,
          itemKind: entry.itemKind,
          count: 1,
          lastLikedAt: entry.createdAt,
        });
      }
      return acc;
    }, new Map()).values()
  ).sort((a, b) => b.count - a.count || b.lastLikedAt.localeCompare(a.lastLikedAt));

  const navItems: {
    id: TabId;
    label: string;
    icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
    count?: number;
  }[] = [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
    {
      id: "bookings",
      label: "Discovery Calls",
      icon: CalendarCheck,
      count: scheduledCallsCount,
    },
    { id: "leads", label: "Project Leads", icon: Briefcase, count: newLeadsCount },
    { id: "applications", label: "Careers", icon: Users, count: activeApplicantsCount },
    { id: "dev", label: "Dev", icon: Code2, count: devBadgeCount },
    { id: "settings", label: "Widget & Cal.com", icon: SlidersHorizontal },
  ];

  const selectTab = (tab: TabId) => {
    setActiveTab(tab);
    setStatusFilter("all");
    setDevFilter("all");
    setSearch("");
    setMobileNavOpen(false);
  };

  return (
    <div className="flex min-h-screen bg-[#F8F9FB] text-black">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col border-r border-black/10 bg-white lg:flex">
        <div className="flex h-16 items-center border-b border-black/10 px-6">
          <StratwingsLogo tone="dark" size="sm" showDot={false} />
        </div>

        <nav aria-label="Agency dashboard navigation" className="flex-1 space-y-1 p-4">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => selectTab(item.id)}
                className={`flex w-full cursor-pointer items-center justify-between rounded-[10px] px-3.5 py-2.5 text-sm font-medium ${
                  active
                    ? "bg-[#111114] text-white"
                    : "text-[#555555] hover:bg-[#F2F3F5] hover:text-black"
                }`}
              >
                <span className="flex items-center gap-3">
                  <Icon className="h-4 w-4 shrink-0" aria-hidden={true} />
                  <span>{item.label}</span>
                </span>
                {typeof item.count === "number" && item.count > 0 ? (
                  <span
                    className={`rounded-full px-2 py-0.5 text-[11px] font-semibold tabular-nums ${
                      active
                        ? "bg-white/20 text-white"
                        : "bg-[#F2F3F5] text-black"
                    }`}
                  >
                    {item.count}
                  </span>
                ) : null}
              </button>
            );
          })}
        </nav>

        <div className="space-y-1.5 border-t border-black/10 p-4 text-sm">
          <div className="mb-2 flex items-center gap-2 rounded-[8px] bg-[#F2F3F5] px-3 py-2 text-xs">
            <Database className="h-3.5 w-3.5 shrink-0 text-black" aria-hidden="true" />
            <span className="font-medium text-black">
              {storageMode === "mysql" ? "MySQL Connected" : "Local Storage"}
            </span>
          </div>
          {toSafeHttpUrl(data.settings.calUrl) ? (
            <a
              href={toSafeHttpUrl(data.settings.calUrl)!}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-[8px] px-3 py-2 text-[#555555] hover:bg-[#F2F3F5] hover:text-black"
            >
              <span>Open Cal.com</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ) : null}
          <Link
            href="/"
            className="flex items-center gap-2 rounded-[8px] px-3 py-2 text-[#555555] hover:bg-[#F2F3F5] hover:text-black"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>View Website</span>
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full cursor-pointer items-center gap-2 rounded-[8px] px-3 py-2 text-[#555555] hover:bg-[#F2F3F5] hover:text-black"
          >
            <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Mobile Navigation Drawer */}
      {mobileNavOpen ? (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            onClick={() => setMobileNavOpen(false)}
            className="fixed inset-0 bg-black/40"
          />
          <aside className="relative z-10 flex w-72 max-w-[82vw] flex-col bg-white">
            <div className="flex h-16 items-center justify-between border-b border-black/10 px-5">
              <StratwingsLogo tone="dark" size="sm" showDot={false} />
              <button
                type="button"
                onClick={() => setMobileNavOpen(false)}
                aria-label="Close navigation"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-black"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <nav className="flex-1 space-y-1 p-4">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => selectTab(item.id)}
                    className={`flex w-full cursor-pointer items-center justify-between rounded-[10px] px-3.5 py-2.5 text-sm font-medium ${
                      active ? "bg-[#111114] text-white" : "text-[#555555]"
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <Icon className="h-4 w-4 shrink-0" aria-hidden={true} />
                      <span>{item.label}</span>
                    </span>
                    {typeof item.count === "number" && item.count > 0 ? (
                      <span
                        className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                          active ? "bg-white/20 text-white" : "bg-[#F2F3F5] text-black"
                        }`}
                      >
                        {item.count}
                      </span>
                    ) : null}
                  </button>
                );
              })}
            </nav>
            <div className="space-y-1 border-t border-black/10 p-4 text-sm">
              <Link href="/" className="block px-3 py-2 text-[#555555]">
                ← Back to Website
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="block w-full cursor-pointer px-3 py-2 text-left text-[#555555]"
              >
                Sign Out
              </button>
            </div>
          </aside>
        </div>
      ) : null}

      {/* Main Content Workspace */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Bar */}
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-4 border-b border-black/10 bg-white px-5 sm:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileNavOpen(true)}
              aria-label="Open agency navigation"
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-[8px] border border-black/15 text-black lg:hidden"
            >
              <Menu className="h-4 w-4" aria-hidden="true" />
            </button>
            <h1 className="font-display text-lg font-bold tracking-[-0.015em] text-black sm:text-xl">
              {navItems.find((n) => n.id === activeTab)?.label ?? "Agency Dashboard"}
            </h1>
          </div>

          <div className="flex items-center gap-2.5">
            {activeTab !== "settings" ? (
              <div className="relative hidden md:block">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#66666E]"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder={
                    activeTab === "dev"
                      ? "Search feedback, work items..."
                      : "Search clients, brands..."
                  }
                  className="h-10 w-56 rounded-[8px] border border-black/15 bg-[#FAFAFA] pl-9 pr-3 text-sm text-black placeholder:text-black/45 focus:border-black focus:bg-white focus:outline-none md:w-64"
                />
              </div>
            ) : null}

            <button
              type="button"
              onClick={() => void fetchDashboardData()}
              aria-label="Refresh dashboard data"
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-[8px] border border-black/15 bg-white text-black hover:border-black"
            >
              <RefreshCw
                className={`h-4 w-4 ${loading ? "animate-spin" : ""}`}
                aria-hidden="true"
              />
            </button>

            {activeTab !== "settings" ? (
              <button
                type="button"
                onClick={handleExportCurrentCsv}
                className="hidden h-10 shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-[8px] border border-black/15 bg-white px-3.5 text-xs font-medium text-black hover:border-black sm:inline-flex"
              >
                <Download className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Export CSV</span>
              </button>
            ) : null}

            <button
              type="button"
              onClick={() => {
                setManualDate(new Date().toISOString().slice(0, 10));
                setShowAddBooking(true);
              }}
              className="inline-flex h-10 shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full bg-[#171717] px-4 font-display text-xs font-medium text-[#FAFAFA] hover:bg-[#262626]"
            >
              <Plus className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Log Call</span>
            </button>
          </div>
        </header>

        {/* Live Status Toast */}
        {toast ? (
          <div
            role="status"
            className="fixed bottom-5 right-5 z-50 rounded-[10px] bg-[#111114] px-4 py-2.5 text-xs font-medium text-white shadow-lg"
          >
            {toast}
          </div>
        ) : null}

        {/* Manual Discovery Call Modal */}
        {showAddBooking ? (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4">
            <div className="w-full max-w-lg rounded-[16px] border border-black/10 bg-white p-6 sm:p-8">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-xl font-bold text-black">
                  Log Discovery Call
                </h2>
                <button
                  type="button"
                  onClick={() => setShowAddBooking(false)}
                  aria-label="Close modal"
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[#66666E] hover:text-black"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <form onSubmit={handleAddManualBooking} className="mt-6 grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-medium text-[#555555]">
                    Prospect Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={manualName}
                    onChange={(e) => setManualName(e.target.value)}
                    placeholder="Client name"
                    className="mt-1 w-full border-b border-black/25 py-2 text-sm text-black focus:border-black focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#555555]">
                    Brand / Company
                  </label>
                  <input
                    type="text"
                    value={manualCompany}
                    onChange={(e) => setManualCompany(e.target.value)}
                    placeholder="Brand name"
                    className="mt-1 w-full border-b border-black/25 py-2 text-sm text-black focus:border-black focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#555555]">
                    Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={manualEmail}
                    onChange={(e) => setManualEmail(e.target.value)}
                    placeholder="client@brand.com"
                    className="mt-1 w-full border-b border-black/25 py-2 text-sm text-black focus:border-black focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#555555]">
                    Phone / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    required
                    value={manualPhone}
                    onChange={(e) => setManualPhone(e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    className="mt-1 w-full border-b border-black/25 py-2 text-sm text-black focus:border-black focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#555555]">
                    Date *
                  </label>
                  <input
                    type="date"
                    required
                    value={manualDate}
                    onChange={(e) => setManualDate(e.target.value)}
                    className="mt-1 w-full border-b border-black/25 py-2 text-sm text-black focus:border-black focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#555555]">
                    Time Slot (IST)
                  </label>
                  <select
                    value={manualSlot}
                    onChange={(e) => setManualSlot(e.target.value)}
                    className="mt-1 w-full border-b border-black/25 bg-transparent py-2 text-sm text-black focus:border-black focus:outline-none"
                  >
                    {data.settings.timeSlots.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-[#555555]">
                    Notes / Context
                  </label>
                  <textarea
                    rows={2}
                    value={manualNotes}
                    onChange={(e) => setManualNotes(e.target.value)}
                    placeholder="Key goals, services discussed..."
                    className="mt-1 w-full border-b border-black/25 py-2 text-sm text-black focus:border-black focus:outline-none"
                  />
                </div>
                <div className="flex justify-end gap-3 sm:col-span-2">
                  <button
                    type="button"
                    onClick={() => setShowAddBooking(false)}
                    className="h-10 cursor-pointer rounded-[8px] border border-black/15 px-4 text-xs font-medium text-black"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="h-10 cursor-pointer rounded-full bg-[#171717] px-5 text-xs font-medium text-[#FAFAFA] hover:bg-[#262626]"
                  >
                    Save Call
                  </button>
                </div>
              </form>
            </div>
          </div>
        ) : null}

        {/* Workspace Body */}
        <div className="flex-1 p-5 sm:p-8">
          {activeTab === "overview" ? (
            <div className="space-y-8">
              {/* 4 Clean KPI Cards */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {[
                  {
                    label: "Scheduled Calls",
                    value: scheduledCallsCount,
                    sub: `${data.bookings.length} total logged`,
                    icon: CalendarCheck,
                    tab: "bookings" as TabId,
                  },
                  {
                    label: "New Project Leads",
                    value: newLeadsCount,
                    sub: `${data.leads.length} total inquiries`,
                    icon: Briefcase,
                    tab: "leads" as TabId,
                  },
                  {
                    label: "Active Applicants",
                    value: activeApplicantsCount,
                    sub: `${data.applications.length} total resumes`,
                    icon: Users,
                    tab: "applications" as TabId,
                  },
                  {
                    label: "Site & Work Likes",
                    value: totalLikesCount,
                    sub: `${data.devComments.length} site feedback comments`,
                    icon: Heart,
                    tab: "dev" as TabId,
                  },
                ].map((kpi) => {
                  const Icon = kpi.icon;
                  return (
                    <button
                      key={kpi.label}
                      type="button"
                      onClick={() => selectTab(kpi.tab)}
                      className="flex cursor-pointer flex-col rounded-[14px] border border-black/10 bg-white p-6 text-left hover:border-black/30"
                    >
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-[8px] bg-[#F2F3F5] text-black">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <p className="mt-5 font-display text-3xl font-bold tabular-nums text-black">
                        {kpi.value}
                      </p>
                      <p className="mt-1 text-sm font-semibold text-black">{kpi.label}</p>
                      <p className="mt-0.5 text-xs text-[#66666E]">{kpi.sub}</p>
                    </button>
                  );
                })}
              </div>

              {/* 2-Column Activity Overview */}
              <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
                {/* Upcoming Discovery Calls */}
                <section className="rounded-[14px] border border-black/10 bg-white p-6 xl:col-span-7">
                  <div className="flex items-center justify-between gap-4">
                    <h2 className="font-display text-base font-bold text-black">
                      Upcoming 1-1 Discovery Calls
                    </h2>
                    <button
                      type="button"
                      onClick={() => selectTab("bookings")}
                      className="cursor-pointer text-xs font-semibold text-[#2257EB] hover:underline"
                    >
                      View all
                    </button>
                  </div>

                  {data.bookings.length === 0 ? (
                    <p className="mt-6 text-sm text-[#66666E]">No discovery calls logged yet.</p>
                  ) : (
                    <div className="mt-4 divide-y divide-black/10">
                      {data.bookings.slice(0, 5).map((booking) => (
                        <div
                          key={booking.id}
                          className="flex flex-col justify-between gap-3 py-4 sm:flex-row sm:items-center"
                        >
                          <div className="min-w-0">
                            <p className="font-display text-sm font-bold text-black">
                              {booking.name}{" "}
                              <span className="font-normal text-[#66666E]">
                                · {booking.company}
                              </span>
                            </p>
                            <p className="mt-0.5 text-xs text-[#555555]">
                              {booking.dateLabel} at {booking.timeSlot} IST · {booking.email}
                            </p>
                          </div>

                          <div className="flex shrink-0 items-center gap-2">
                            <select
                              aria-label={`Status for ${booking.name}`}
                              value={booking.status}
                              onChange={(e) =>
                                void updateItemStatus(
                                  "booking",
                                  booking.id,
                                  e.target.value as BookingStatus
                                )
                              }
                              className="h-8 rounded-[6px] border border-black/15 bg-[#FAFAFA] px-2 text-xs font-medium text-black"
                            >
                              <option value="scheduled">Scheduled</option>
                              <option value="completed">Completed</option>
                              <option value="rescheduled">Rescheduled</option>
                              <option value="cancelled">Cancelled</option>
                            </select>
                            {booking.phone ? (
                              <a
                                href={`https://wa.me/${cleanWhatsAppDigits(booking.phone)}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`WhatsApp ${booking.name}`}
                                className="inline-flex h-8 w-8 items-center justify-center rounded-[6px] border border-black/15 text-black hover:border-black"
                              >
                                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                              </a>
                            ) : null}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </section>

                {/* Right Column: Latest Project Leads + Latest Dev & Work Activity */}
                <div className="space-y-6 xl:col-span-5">
                  <section className="rounded-[14px] border border-black/10 bg-white p-6">
                    <div className="flex items-center justify-between gap-4">
                      <h2 className="font-display text-base font-bold text-black">
                        Latest Project Leads
                      </h2>
                      <button
                        type="button"
                        onClick={() => selectTab("leads")}
                        className="cursor-pointer text-xs font-semibold text-[#2257EB] hover:underline"
                      >
                        View all
                      </button>
                    </div>
                    {data.leads.length === 0 ? (
                      <p className="mt-4 text-sm text-[#66666E]">No leads received yet.</p>
                    ) : (
                      <div className="mt-4 divide-y divide-black/10">
                        {data.leads.slice(0, 3).map((lead) => (
                          <div key={lead.id} className="py-3">
                            <div className="flex items-center justify-between gap-2">
                              <p className="font-display text-sm font-bold text-black">
                                {lead.company}
                              </p>
                              <span className="text-xs font-medium text-[#2257EB]">
                                {lead.budget}
                              </span>
                            </div>
                            <p className="mt-0.5 text-xs text-[#66666E]">
                              {lead.name} · {lead.service}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}
                  </section>

                  <section className="rounded-[14px] border border-black/10 bg-white p-6">
                    <div className="flex items-center justify-between gap-4">
                      <h2 className="font-display text-base font-bold text-black">
                        Dev Feedback &amp; Work Likes
                      </h2>
                      <button
                        type="button"
                        onClick={() => selectTab("dev")}
                        className="cursor-pointer text-xs font-semibold text-[#2257EB] hover:underline"
                      >
                        Open Dev Tab
                      </button>
                    </div>

                    <div className="mt-4 grid grid-cols-3 gap-2.5 text-center">
                      <div className="rounded-[10px] bg-[#F8F9FB] px-2 py-3">
                        <p className="font-display text-xl font-bold tabular-nums text-black">
                          {data.devLikes.length}
                        </p>
                        <p className="mt-0.5 text-[11px] text-[#66666E]">Site Likes</p>
                      </div>
                      <div className="rounded-[10px] bg-[#F8F9FB] px-2 py-3">
                        <p className="font-display text-xl font-bold tabular-nums text-black">
                          {data.devComments.length}
                        </p>
                        <p className="mt-0.5 text-[11px] text-[#66666E]">Comments</p>
                      </div>
                      <div className="rounded-[10px] bg-[#F8F9FB] px-2 py-3">
                        <p className="font-display text-xl font-bold tabular-nums text-black">
                          {data.workLikes.length}
                        </p>
                        <p className="mt-0.5 text-[11px] text-[#66666E]">Work Likes</p>
                      </div>
                    </div>

                    {data.devComments[0] ? (
                      <div className="mt-4 border-t border-black/10 pt-3">
                        <p className="text-xs font-semibold text-black">
                          Latest feedback · {data.devComments[0].name}
                        </p>
                        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#555555]">
                          {data.devComments[0].comment}
                        </p>
                        <p className="mt-1 text-[11px] text-[#66666E]">
                          {formatShortDate(data.devComments[0].createdAt)}
                        </p>
                      </div>
                    ) : null}
                  </section>
                </div>
              </div>
            </div>
          ) : null}

          {/* TAB: DISCOVERY CALLS */}
          {activeTab === "bookings" ? (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center gap-2">
                {["all", "scheduled", "completed", "rescheduled", "cancelled"].map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setStatusFilter(st)}
                    className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium capitalize ${
                      statusFilter === st
                        ? "bg-[#111114] text-white"
                        : "border border-black/15 bg-white text-[#555555]"
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>

              <div className="overflow-x-auto rounded-[14px] border border-black/10 bg-white">
                <table className="w-full min-w-[720px] text-left text-sm">
                  <thead className="border-b border-black/10 bg-[#FAFAFA] text-xs font-semibold text-[#555555]">
                    <tr>
                      <th className="px-5 py-3.5">Prospect &amp; Brand</th>
                      <th className="px-5 py-3.5">Schedule (IST)</th>
                      <th className="px-5 py-3.5">Notes</th>
                      <th className="px-5 py-3.5">Status</th>
                      <th className="px-5 py-3.5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-black/10">
                    {filteredBookings.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="px-5 py-10 text-center text-sm text-[#66666E]">
                          No discovery calls match this filter.
                        </td>
                      </tr>
                    ) : (
                      filteredBookings.map((b) => (
                        <tr key={b.id}>
                          <td className="px-5 py-4 align-top">
                            <p className="font-display font-bold text-black">{b.name}</p>
                            <p className="text-xs text-[#555555]">{b.company}</p>
                            <p className="mt-1 text-xs text-[#66666E]">
                              {[b.email, b.phone].filter(Boolean).join(" · ")}
                            </p>
                          </td>
                          <td className="px-5 py-4 align-top">
                            <p className="font-medium text-black">{b.dateLabel}</p>
                            <p className="text-xs text-[#2257EB]">{b.timeSlot} IST</p>
                            <p className="mt-1 text-[11px] text-[#66666E]">
                              Booked {formatShortDate(b.createdAt)}
                            </p>
                          </td>
                          <td className="max-w-xs px-5 py-4 align-top text-xs leading-relaxed text-[#555555]">
                            {b.notes || "—"}
                          </td>
                          <td className="px-5 py-4 align-top">
                            <select
                              aria-label={`Update status for ${b.name}`}
                              value={b.status}
                              onChange={(e) =>
                                void updateItemStatus(
                                  "booking",
                                  b.id,
                                  e.target.value as BookingStatus
                                )
                              }
                              className="h-8 rounded-[6px] border border-black/15 bg-[#FAFAFA] px-2 text-xs font-medium text-black"
                            >
                              <option value="scheduled">Scheduled</option>
                              <option value="completed">Completed</option>
                              <option value="rescheduled">Rescheduled</option>
                              <option value="cancelled">Cancelled</option>
                            </select>
                          </td>
                          <td className="px-5 py-4 align-top">
                            <div className="flex justify-end gap-1.5">
                              {b.phone ? (
                                <a
                                  href={`https://wa.me/${cleanWhatsAppDigits(b.phone)}`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  aria-label={`WhatsApp ${b.name}`}
                                  className="inline-flex h-8 w-8 items-center justify-center rounded-[6px] border border-black/15 text-black hover:border-black"
                                >
                                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                                </a>
                              ) : null}
                              <a
                                href={`mailto:${b.email}`}
                                aria-label={`Email ${b.name}`}
                                className="inline-flex h-8 w-8 items-center justify-center rounded-[6px] border border-black/15 text-black hover:border-black"
                              >
                                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                              </a>
                              <button
                                type="button"
                                onClick={() => void deleteItem("booking", b.id)}
                                aria-label={`Delete ${b.name}`}
                                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-[6px] border border-black/15 text-[#66666E] hover:border-black hover:text-black"
                              >
                                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          ) : null}

          {/* TAB: PROJECT LEADS */}
          {activeTab === "leads" ? (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center gap-2">
                {["all", "new", "contacted", "proposal", "won", "lost"].map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setStatusFilter(st)}
                    className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium capitalize ${
                      statusFilter === st
                        ? "bg-[#111114] text-white"
                        : "border border-black/15 bg-white text-[#555555]"
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>

              <div className="grid gap-4">
                {filteredLeads.length === 0 ? (
                  <div className="rounded-[14px] border border-black/10 bg-white p-10 text-center text-sm text-[#66666E]">
                    No project leads match this filter.
                  </div>
                ) : (
                  filteredLeads.map((lead) => (
                    <article
                      key={lead.id}
                      className="rounded-[14px] border border-black/10 bg-white p-6"
                    >
                      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                        <div>
                          <div className="flex flex-wrap items-center gap-2.5">
                            <h3 className="font-display text-base font-bold text-black">
                              {lead.company}
                            </h3>
                            <span className="rounded-[4px] bg-[#F2F3F5] px-2 py-0.5 text-xs font-medium text-black">
                              {lead.service}
                            </span>
                            <span className="text-xs font-semibold text-[#2257EB]">
                              {lead.budget}
                            </span>
                          </div>
                          <p className="mt-1 text-xs text-[#66666E]">
                            {lead.name} · {lead.industry} · {lead.email} · {lead.phone} ·{" "}
                            {formatShortDate(lead.createdAt)}
                          </p>
                          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#333333]">
                            {lead.message}
                          </p>
                        </div>

                        <div className="flex shrink-0 items-center gap-2">
                          <select
                            aria-label={`Stage for ${lead.company}`}
                            value={lead.status}
                            onChange={(e) =>
                              void updateItemStatus(
                                "lead",
                                lead.id,
                                e.target.value as LeadStatus
                              )
                            }
                            className="h-8 rounded-[6px] border border-black/15 bg-[#FAFAFA] px-2 text-xs font-medium text-black"
                          >
                            <option value="new">New</option>
                            <option value="contacted">Contacted</option>
                            <option value="proposal">Proposal Sent</option>
                            <option value="won">Won</option>
                            <option value="lost">Lost</option>
                          </select>
                          <a
                            href={`https://wa.me/${cleanWhatsAppDigits(lead.phone)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`WhatsApp ${lead.name}`}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-[6px] border border-black/15 text-black hover:border-black"
                          >
                            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                          <button
                            type="button"
                            onClick={() => void deleteItem("lead", lead.id)}
                            aria-label={`Delete ${lead.company}`}
                            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-[6px] border border-black/15 text-[#66666E] hover:border-black hover:text-black"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    </article>
                  ))
                )}
              </div>
            </div>
          ) : null}

          {/* TAB: CAREERS */}
          {activeTab === "applications" ? (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center gap-2">
                {["all", "new", "shortlisted", "interview", "hired", "archived"].map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setStatusFilter(st)}
                    className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium capitalize ${
                      statusFilter === st
                        ? "bg-[#111114] text-white"
                        : "border border-black/15 bg-white text-[#555555]"
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>

              <div className="grid gap-4">
                {filteredApplications.length === 0 ? (
                  <div className="rounded-[14px] border border-black/10 bg-white p-10 text-center text-sm text-[#66666E]">
                    No career applications match this filter.
                  </div>
                ) : (
                  filteredApplications.map((app) => (
                    <article
                      key={app.id}
                      className="flex flex-col justify-between gap-4 rounded-[14px] border border-black/10 bg-white p-6 sm:flex-row sm:items-start"
                    >
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5">
                          <h3 className="font-display text-base font-bold text-black">
                            {app.name}
                          </h3>
                          <span className="rounded-[4px] bg-[#F2F3F5] px-2 py-0.5 text-xs font-medium text-black">
                            {app.role}
                          </span>
                          <span className="text-xs text-[#66666E]">{app.location}</span>
                        </div>
                        <p className="mt-1 text-xs text-[#66666E]">
                          {app.email} {app.phone ? `· ${app.phone}` : ""} · Resume:{" "}
                          <span className="font-medium text-black">{app.resumeName}</span> ·{" "}
                          {formatShortDate(app.createdAt)}
                        </p>
                        {toSafeHttpUrl(app.portfolioUrl) ? (
                          <a
                            href={toSafeHttpUrl(app.portfolioUrl)!}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-[#2257EB] hover:underline"
                          >
                            <span>Open Portfolio</span>
                            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                          </a>
                        ) : null}
                        {app.note ? (
                          <p className="mt-2 text-sm text-[#333333]">{app.note}</p>
                        ) : null}
                      </div>

                      <div className="flex shrink-0 items-center gap-2">
                        <select
                          aria-label={`Hiring stage for ${app.name}`}
                          value={app.status}
                          onChange={(e) =>
                            void updateItemStatus(
                              "application",
                              app.id,
                              e.target.value as ApplicationStatus
                            )
                          }
                          className="h-8 rounded-[6px] border border-black/15 bg-[#FAFAFA] px-2 text-xs font-medium text-black"
                        >
                          <option value="new">New</option>
                          <option value="shortlisted">Shortlisted</option>
                          <option value="interview">Interview</option>
                          <option value="hired">Hired</option>
                          <option value="archived">Archived</option>
                        </select>
                        <button
                          type="button"
                          onClick={() => void deleteItem("application", app.id)}
                          aria-label={`Delete application from ${app.name}`}
                          className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-[6px] border border-black/15 text-[#66666E] hover:border-black hover:text-black"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </article>
                  ))
                )}
              </div>
            </div>
          ) : null}

          {/* TAB: DEV (Dipak Halder Profile Likes & Feedback + Work Likes with Dates) */}
          {activeTab === "dev" ? (
            <div className="space-y-6">
              {/* 3 Dev KPI Cards */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="rounded-[14px] border border-black/10 bg-white p-5">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-[8px] bg-[#FF3B6B]/10 text-[#E11D48]">
                      <Heart className="h-4 w-4 fill-current" aria-hidden="true" />
                    </span>
                    <span className="text-[11px] font-medium text-[#66666E]">
                      {data.devLikes[0]
                        ? `Last: ${formatShortDate(data.devLikes[0].createdAt)}`
                        : "No likes yet"}
                    </span>
                  </div>
                  <p className="mt-4 font-display text-3xl font-bold tabular-nums text-black">
                    {data.devLikes.length}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-black">Website Likes</p>
                  <p className="mt-0.5 text-xs text-[#66666E]">From Dipak Halder profile</p>
                </div>

                <div className="rounded-[14px] border border-black/10 bg-white p-5">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-[8px] bg-[#2257EB]/10 text-[#2257EB]">
                      <MessageSquare className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="text-[11px] font-medium text-[#66666E]">
                      {data.devComments[0]
                        ? `Last: ${formatShortDate(data.devComments[0].createdAt)}`
                        : "No comments yet"}
                    </span>
                  </div>
                  <p className="mt-4 font-display text-3xl font-bold tabular-nums text-black">
                    {data.devComments.length}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-black">Site Feedback</p>
                  <p className="mt-0.5 text-xs text-[#66666E]">Visitor comments &amp; notes</p>
                </div>

                <div className="rounded-[14px] border border-black/10 bg-white p-5">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-[8px] bg-[#F2F3F5] text-black">
                      <Heart className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="text-[11px] font-medium text-[#66666E]">
                      {data.workLikes[0]
                        ? `Last: ${formatShortDate(data.workLikes[0].createdAt)}`
                        : "No work likes yet"}
                    </span>
                  </div>
                  <p className="mt-4 font-display text-3xl font-bold tabular-nums text-black">
                    {data.workLikes.length}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-black">Work Portfolio Likes</p>
                  <p className="mt-0.5 text-xs text-[#66666E]">
                    Across {workLikeSummaries.length}{" "}
                    {workLikeSummaries.length === 1 ? "item" : "items"}
                  </p>
                </div>
              </div>

              {/* Filter Pills */}
              <div className="flex flex-wrap items-center gap-2">
                {[
                  { id: "all" as DevSubFilter, label: "All Dev Data" },
                  {
                    id: "comments" as DevSubFilter,
                    label: `Feedback Comments (${data.devComments.length})`,
                  },
                  {
                    id: "work_likes" as DevSubFilter,
                    label: `Work Likes (${data.workLikes.length})`,
                  },
                  {
                    id: "site_likes" as DevSubFilter,
                    label: `Site Likes (${data.devLikes.length})`,
                  },
                ].map((pill) => (
                  <button
                    key={pill.id}
                    type="button"
                    onClick={() => setDevFilter(pill.id)}
                    className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium ${
                      devFilter === pill.id
                        ? "bg-[#111114] text-white"
                        : "border border-black/15 bg-white text-[#555555]"
                    }`}
                  >
                    {pill.label}
                  </button>
                ))}
              </div>

              {/* Section 1: Website Feedback Comments */}
              {devFilter === "all" || devFilter === "comments" ? (
                <section className="rounded-[14px] border border-black/10 bg-white p-6">
                  <div className="flex items-center justify-between gap-3">
                    <h2 className="font-display text-base font-bold text-black">
                      Website Feedback Comments
                    </h2>
                    <span className="text-xs text-[#66666E]">
                      {filteredDevComments.length}{" "}
                      {filteredDevComments.length === 1 ? "comment" : "comments"}
                    </span>
                  </div>

                  {filteredDevComments.length === 0 ? (
                    <p className="mt-5 text-sm text-[#66666E]">
                      No website feedback comments yet. Visitors can submit feedback from Dipak
                      Halder&apos;s profile on the Team page.
                    </p>
                  ) : (
                    <div className="mt-4 divide-y divide-black/10">
                      {filteredDevComments.map((item) => (
                        <article
                          key={item.id}
                          className="flex flex-col justify-between gap-3 py-4 sm:flex-row sm:items-start"
                        >
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              <p className="font-display text-sm font-bold text-black">
                                {item.name}
                              </p>
                              <span className="text-xs text-[#66666E]">
                                · {formatShortDate(item.createdAt)}
                              </span>
                            </div>
                            <p className="mt-1.5 text-sm leading-relaxed text-[#333333]">
                              {item.comment}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => void deleteItem("dev_comment", item.id)}
                            aria-label={`Delete comment from ${item.name}`}
                            className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-[6px] border border-black/15 text-[#66666E] hover:border-black hover:text-black"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </article>
                      ))}
                    </div>
                  )}
                </section>
              ) : null}

              {/* Section 2: Work Portfolio Likes (Grouped Summary + Dated Activity) */}
              {devFilter === "all" || devFilter === "work_likes" ? (
                <section className="rounded-[14px] border border-black/10 bg-white p-6">
                  <div className="flex items-center justify-between gap-3">
                    <h2 className="font-display text-base font-bold text-black">
                      Work Portfolio Likes
                    </h2>
                    <span className="text-xs text-[#66666E]">
                      {filteredWorkLikes.length} total{" "}
                      {filteredWorkLikes.length === 1 ? "like" : "likes"}
                    </span>
                  </div>

                  {filteredWorkLikes.length === 0 ? (
                    <p className="mt-5 text-sm text-[#66666E]">
                      No work items liked yet. Likes from the Work page and case studies will
                      appear here with dates.
                    </p>
                  ) : (
                    <div className="mt-4 space-y-6">
                      {/* Top Liked Items Summary */}
                      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                        {workLikeSummaries.map((item) => (
                          <div
                            key={item.itemId}
                            className="rounded-[12px] border border-black/10 bg-[#FAFAFA] p-4"
                          >
                            <div className="flex items-start justify-between gap-2">
                              <div className="min-w-0">
                                <p className="truncate font-display text-sm font-bold text-black">
                                  {item.itemTitle}
                                </p>
                                <p className="mt-0.5 text-xs text-[#66666E]">
                                  {item.itemTag ? `#${item.itemTag} · ` : ""}
                                  <span className="capitalize">{item.itemKind}</span>
                                </p>
                              </div>
                              <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#FF3B6B]/10 px-2.5 py-1 text-xs font-semibold tabular-nums text-[#E11D48]">
                                <Heart className="h-3 w-3 fill-current" aria-hidden="true" />
                                {item.count}
                              </span>
                            </div>
                            <p className="mt-2.5 text-[11px] text-[#66666E]">
                              Last liked {formatShortDate(item.lastLikedAt)}
                            </p>
                          </div>
                        ))}
                      </div>

                      {/* Dated Work Likes Log */}
                      <div className="overflow-x-auto rounded-[10px] border border-black/10">
                        <table className="w-full min-w-[540px] text-left text-xs">
                          <thead className="border-b border-black/10 bg-[#FAFAFA] font-semibold text-[#555555]">
                            <tr>
                              <th className="px-4 py-2.5">Work Item</th>
                              <th className="px-4 py-2.5">Type / Tag</th>
                              <th className="px-4 py-2.5">Liked Date</th>
                              <th className="px-4 py-2.5 text-right">Action</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-black/10">
                            {filteredWorkLikes.map((entry) => (
                              <tr key={entry.id}>
                                <td className="px-4 py-3 font-medium text-black">
                                  {entry.itemTitle}
                                </td>
                                <td className="px-4 py-3 text-[#66666E]">
                                  <span className="capitalize">{entry.itemKind}</span>
                                  {entry.itemTag ? ` · #${entry.itemTag}` : ""}
                                </td>
                                <td className="px-4 py-3 tabular-nums text-[#555555]">
                                  {formatShortDate(entry.createdAt)}
                                </td>
                                <td className="px-4 py-3 text-right">
                                  <button
                                    type="button"
                                    onClick={() => void deleteItem("work_like", entry.id)}
                                    aria-label={`Remove like for ${entry.itemTitle}`}
                                    className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-[6px] border border-black/15 text-[#66666E] hover:border-black hover:text-black"
                                  >
                                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                                  </button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}
                </section>
              ) : null}

              {/* Section 3: Website Likes Log (Dipak Halder Profile) */}
              {devFilter === "all" || devFilter === "site_likes" ? (
                <section className="rounded-[14px] border border-black/10 bg-white p-6">
                  <div className="flex items-center justify-between gap-3">
                    <h2 className="font-display text-base font-bold text-black">
                      Website Likes Log (Dipak Halder Profile)
                    </h2>
                    <span className="text-xs text-[#66666E]">
                      {data.devLikes.length} total{" "}
                      {data.devLikes.length === 1 ? "like" : "likes"}
                    </span>
                  </div>

                  {data.devLikes.length === 0 ? (
                    <p className="mt-5 text-sm text-[#66666E]">
                      No website likes recorded yet.
                    </p>
                  ) : (
                    <div className="mt-4 overflow-x-auto rounded-[10px] border border-black/10">
                      <table className="w-full min-w-[440px] text-left text-xs">
                        <thead className="border-b border-black/10 bg-[#FAFAFA] font-semibold text-[#555555]">
                          <tr>
                            <th className="px-4 py-2.5">Source</th>
                            <th className="px-4 py-2.5">Liked Date</th>
                            <th className="px-4 py-2.5 text-right">Action</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-black/10">
                          {data.devLikes.map((entry) => (
                            <tr key={entry.id}>
                              <td className="px-4 py-3 font-medium text-black">
                                <span className="inline-flex items-center gap-1.5">
                                  <Heart
                                    className="h-3.5 w-3.5 fill-[#FF3B6B] text-[#FF3B6B]"
                                    aria-hidden="true"
                                  />
                                  <span>Website Like</span>
                                </span>
                              </td>
                              <td className="px-4 py-3 tabular-nums text-[#555555]">
                                {formatShortDate(entry.createdAt)}
                              </td>
                              <td className="px-4 py-3 text-right">
                                <button
                                  type="button"
                                  onClick={() => void deleteItem("dev_like", entry.id)}
                                  aria-label="Remove website like"
                                  className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-[6px] border border-black/15 text-[#66666E] hover:border-black hover:text-black"
                                >
                                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </section>
              ) : null}
            </div>
          ) : null}

          {/* TAB: WIDGET & CAL.COM SETTINGS */}
          {activeTab === "settings" && settingsDraft ? (
            <div className="max-w-2xl">
              <form
                onSubmit={handleSaveSettings}
                className="rounded-[14px] border border-black/10 bg-white p-6 sm:p-8"
              >
                <div className="flex items-center justify-between gap-4 border-b border-black/10 pb-5">
                  <div>
                    <h2 className="font-display text-lg font-bold text-black">
                      Floating Discovery Call Widget
                    </h2>
                    <p className="mt-0.5 text-xs text-[#66666E]">
                      Changes update the live floating widget across your Stratwings website.
                    </p>
                  </div>
                  <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-black">
                    <input
                      type="checkbox"
                      checked={settingsDraft.enabled}
                      onChange={(e) =>
                        setSettingsDraft({ ...settingsDraft, enabled: e.target.checked })
                      }
                      className="h-4 w-4 accent-[#2257EB]"
                    />
                    <span>{settingsDraft.enabled ? "Enabled" : "Hidden"}</span>
                  </label>
                </div>

                <div className="mt-6 grid gap-6 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-medium text-[#555555]">Host Name</label>
                    <input
                      type="text"
                      required
                      value={settingsDraft.hostName}
                      onChange={(e) =>
                        setSettingsDraft({ ...settingsDraft, hostName: e.target.value })
                      }
                      className="mt-1 w-full border-b border-black/25 py-2 text-sm text-black focus:border-black focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#555555]">Host Role</label>
                    <input
                      type="text"
                      required
                      value={settingsDraft.hostRole}
                      onChange={(e) =>
                        setSettingsDraft({ ...settingsDraft, hostRole: e.target.value })
                      }
                      className="mt-1 w-full border-b border-black/25 py-2 text-sm text-black focus:border-black focus:outline-none"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-medium text-[#555555]">
                      Widget Headline
                    </label>
                    <input
                      type="text"
                      required
                      value={settingsDraft.headline}
                      onChange={(e) =>
                        setSettingsDraft({ ...settingsDraft, headline: e.target.value })
                      }
                      className="mt-1 w-full border-b border-black/25 py-2 text-sm text-black focus:border-black focus:outline-none"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-medium text-[#555555]">
                      Widget Description
                    </label>
                    <textarea
                      rows={2}
                      required
                      value={settingsDraft.subtitle}
                      onChange={(e) =>
                        setSettingsDraft({ ...settingsDraft, subtitle: e.target.value })
                      }
                      className="mt-1 w-full border-b border-black/25 py-2 text-sm text-black focus:border-black focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#555555]">
                      Button Label
                    </label>
                    <input
                      type="text"
                      required
                      value={settingsDraft.ctaLabel}
                      onChange={(e) =>
                        setSettingsDraft({ ...settingsDraft, ctaLabel: e.target.value })
                      }
                      className="mt-1 w-full border-b border-black/25 py-2 text-sm text-black focus:border-black focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#555555]">
                      Cal.com Booking URL
                    </label>
                    <input
                      type="url"
                      required
                      value={settingsDraft.calUrl}
                      onChange={(e) =>
                        setSettingsDraft({ ...settingsDraft, calUrl: e.target.value })
                      }
                      className="mt-1 w-full border-b border-black/25 py-2 text-sm text-black focus:border-black focus:outline-none"
                    />
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={handleCopyCalLink}
                    className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-[8px] border border-black/15 bg-white px-3.5 text-xs font-medium text-black hover:border-black"
                  >
                    {copiedCal ? (
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    <span>{copiedCal ? "Copied Cal Link" : "Copy Cal.com URL"}</span>
                  </button>

                  <button
                    type="submit"
                    disabled={savingSettings}
                    className="inline-flex h-11 cursor-pointer items-center justify-center rounded-full bg-[#171717] px-6 font-display text-sm font-medium text-[#FAFAFA] hover:bg-[#262626] disabled:opacity-50"
                  >
                    {savingSettings ? "Saving..." : "Save Widget Settings"}
                  </button>
                </div>
              </form>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
