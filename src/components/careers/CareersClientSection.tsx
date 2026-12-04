"use client";

import * as React from "react";
import { Briefcase, CheckCircle2, MapPin, Upload } from "lucide-react";
import type { CareerRole } from "@data/careers";
import { Badge } from "@/components/ui/badge";
import { ElongatedArrow } from "@/components/ui/ElongatedArrow";
import { trackEvent } from "@/lib/analytics";

interface CareersClientSectionProps {
  roles: CareerRole[];
}

const ACCEPTED_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];
const MAX_FILE_BYTES = 5 * 1024 * 1024;

export function CareersClientSection({ roles }: CareersClientSectionProps) {
  const formRef = React.useRef<HTMLDivElement>(null);
  const [selectedRole, setSelectedRole] = React.useState<string>(roles[0]?.title ?? "General Application");
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [location, setLocation] = React.useState("Siliguri");
  const [portfolioUrl, setPortfolioUrl] = React.useState("");
  const [note, setNote] = React.useState("");
  const [resumeFile, setResumeFile] = React.useState<File | null>(null);
  const [honeypot, setHoneypot] = React.useState("");
  const [status, setStatus] = React.useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = React.useState("");

  const handleApplyClick = (roleTitle: string) => {
    setSelectedRole(roleTitle);
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] ?? null;
    if (!file) {
      setResumeFile(null);
      return;
    }

    const extOk = /\.(pdf|doc|docx)$/i.test(file.name);
    if (!ACCEPTED_TYPES.includes(file.type) && !extOk) {
      setStatus("error");
      setFeedback("Please upload a PDF, DOC, or DOCX resume.");
      event.target.value = "";
      setResumeFile(null);
      return;
    }

    if (file.size > MAX_FILE_BYTES) {
      setStatus("error");
      setFeedback("Resume must be 5 MB or smaller.");
      event.target.value = "";
      setResumeFile(null);
      return;
    }

    setStatus("idle");
    setFeedback("");
    setResumeFile(file);
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !resumeFile) {
      setStatus("error");
      setFeedback("Please fill your name, email, and attach your resume (PDF/DOC/DOCX).");
      return;
    }

    setStatus("submitting");
    setFeedback("");

    try {
      const formData = new FormData();
      formData.append("role", selectedRole);
      formData.append("name", name.trim());
      formData.append("email", email.trim());
      formData.append("phone", phone.trim());
      formData.append("location", location);
      formData.append("portfolioUrl", portfolioUrl.trim());
      formData.append("note", note.trim());
      formData.append("website", honeypot);
      formData.append("resume", resumeFile);

      const response = await fetch("/api/careers", {
        method: "POST",
        body: formData,
      });

      const data = (await response.json().catch(() => null)) as
        | { ok?: boolean; message?: string; error?: string }
        | null;

      if (response.ok) {
        setStatus("success");
        setFeedback(
          data?.message ||
            "Application received! Our hiring leads review portfolios every Friday."
        );
        trackEvent("form_submit", { form: "careers", role: selectedRole });
        return;
      }

      setStatus("error");
      setFeedback(data?.error || "Could not submit your application. Please try again.");
    } catch {
      setStatus("error");
      setFeedback("Network error while uploading. Please retry.");
    }
  };

  return (
    <div className="space-y-16">
      {/* Open Roles List */}
      <div>
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="type-eyebrow text-accent-ink">Open Positions</p>
            <h2 className="type-display-2 mt-2 text-ink">Current openings across studios</h2>
          </div>
          <Badge variant="sample" size="sm">
            TODO: Confirm live roles in /data/careers.ts
          </Badge>
        </div>

        <div data-gsap-stagger-group className="space-y-4">
          {roles.map((role) => (
            <article
              key={role.slug}
              data-gsap-stagger-item
              className="rounded-3xl border border-line bg-surface p-6 transition-colors hover:border-ink/40 sm:p-8"
            >
              <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-start">
                <div className="max-w-3xl">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="accentSoft">{role.department}</Badge>
                    <Badge variant="outline">
                      <MapPin className="h-3 w-3" aria-hidden="true" />
                      {role.location}
                    </Badge>
                    <Badge variant="outline">
                      <Briefcase className="h-3 w-3" aria-hidden="true" />
                      {role.experience}
                    </Badge>
                  </div>

                  <h3 className="mt-3 font-display text-2xl font-bold text-ink">
                    {role.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                    {role.summary}
                  </p>

                  <div className="mt-5 grid gap-5 sm:grid-cols-2">
                    <div>
                      <p className="type-eyebrow text-ink-muted">What you&apos;ll own</p>
                      <ul className="mt-2 list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-ink-secondary sm:text-[13px]">
                        {role.responsibilities.map((r) => (
                          <li key={r}>{r}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="type-eyebrow text-ink-muted">What we look for</p>
                      <ul className="mt-2 list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-ink-secondary sm:text-[13px]">
                        {role.requirements.map((req) => (
                          <li key={req}>{req}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleApplyClick(role.title)}
                  className="group inline-flex h-11 shrink-0 items-center justify-center gap-2.5 rounded-full bg-ink px-6 text-sm font-semibold text-on-dark transition-colors hover:bg-accent hover:text-ink cursor-pointer"
                >
                  <span>Apply Now</span>
                  <ElongatedArrow />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Application Form with Resume Upload */}
      <div
        ref={formRef}
        id="apply"
        className="rounded-[2rem] border border-line bg-surface p-6 sm:p-10"
      >
        <div className="max-w-2xl">
          <p className="type-eyebrow text-accent-ink">Direct Application</p>
          <h2 className="type-display-2 mt-2 text-ink">Send your portfolio &amp; resume</h2>
          <p className="mt-2 text-sm text-ink-secondary">
            Don&apos;t see your exact title? Choose &ldquo;General Application&rdquo; and show
            us what you&apos;ve built, shot, or scaled.
          </p>
        </div>

        {status === "success" ? (
          <div
            role="status"
            className="mt-8 rounded-2xl border border-accent/40 bg-accent-soft p-6"
          >
            <CheckCircle2 className="h-6 w-6 text-accent-ink" aria-hidden="true" />
            <h3 className="mt-2 font-display text-xl font-bold text-ink">
              Application Sent!
            </h3>
            <p className="mt-1 text-sm text-ink-secondary">{feedback}</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-8 grid gap-5 sm:grid-cols-2">
            {/* Honeypot anti-spam field */}
            <input
              type="text"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              className="hidden"
            />

            <div>
              <label htmlFor="career-role" className="block text-xs font-semibold uppercase tracking-wider text-ink-secondary">
                Role Applying For *
              </label>
              <select
                id="career-role"
                value={selectedRole}
                onChange={(e) => setSelectedRole(e.target.value)}
                className="mt-2 h-11 w-full rounded-xl border border-line bg-canvas px-4 text-sm text-ink focus:border-ink focus:outline-none"
              >
                {roles.map((r) => (
                  <option key={r.slug} value={r.title}>
                    {r.title}
                  </option>
                ))}
                <option value="General Application">General Application / Wildcard</option>
              </select>
            </div>

            <div>
              <label htmlFor="career-location" className="block text-xs font-semibold uppercase tracking-wider text-ink-secondary">
                Preferred Studio
              </label>
              <select
                id="career-location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="mt-2 h-11 w-full rounded-xl border border-line bg-canvas px-4 text-sm text-ink focus:border-ink focus:outline-none"
              >
                <option value="Siliguri">Siliguri Studio</option>
                <option value="Bangalore">Bangalore Office</option>
                <option value="Hybrid / Remote">Hybrid / Open to Relocate</option>
              </select>
            </div>

            <div>
              <label htmlFor="career-name" className="block text-xs font-semibold uppercase tracking-wider text-ink-secondary">
                Full Name *
              </label>
              <input
                id="career-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your full name"
                className="mt-2 h-11 w-full rounded-xl border border-line bg-canvas px-4 text-sm text-ink focus:border-ink focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="career-email" className="block text-xs font-semibold uppercase tracking-wider text-ink-secondary">
                Email Address *
              </label>
              <input
                id="career-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@email.com"
                className="mt-2 h-11 w-full rounded-xl border border-line bg-canvas px-4 text-sm text-ink focus:border-ink focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="career-phone" className="block text-xs font-semibold uppercase tracking-wider text-ink-secondary">
                Phone / WhatsApp
              </label>
              <input
                id="career-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98XXX XXXXX"
                className="mt-2 h-11 w-full rounded-xl border border-line bg-canvas px-4 text-sm text-ink focus:border-ink focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="career-portfolio" className="block text-xs font-semibold uppercase tracking-wider text-ink-secondary">
                Portfolio / Reels Drive / LinkedIn URL
              </label>
              <input
                id="career-portfolio"
                type="url"
                value={portfolioUrl}
                onChange={(e) => setPortfolioUrl(e.target.value)}
                placeholder="https://..."
                className="mt-2 h-11 w-full rounded-xl border border-line bg-canvas px-4 text-sm text-ink focus:border-ink focus:outline-none"
              />
            </div>

            {/* Resume File Upload */}
            <div className="sm:col-span-2">
              <label htmlFor="career-resume" className="block text-xs font-semibold uppercase tracking-wider text-ink-secondary">
                Resume / CV (PDF, DOC, DOCX · max 5 MB) *
              </label>
              <label
                htmlFor="career-resume"
                className="mt-2 flex cursor-pointer items-center justify-between gap-4 rounded-2xl border border-dashed border-ink/30 bg-canvas px-5 py-4 transition-colors hover:border-accent"
              >
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-surface text-accent-ink">
                    <Upload className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-ink">
                      {resumeFile ? resumeFile.name : "Choose resume file"}
                    </p>
                    <p className="text-xs text-ink-muted">
                      {resumeFile
                        ? `${(resumeFile.size / 1024).toFixed(0)} KB ready to upload`
                        : "PDF, DOC, or DOCX up to 5 MB"}
                    </p>
                  </div>
                </div>
                <span className="rounded-full border border-line bg-surface px-3.5 py-1.5 text-xs font-semibold text-ink">
                  Browse
                </span>
              </label>
              <input
                id="career-resume"
                type="file"
                required
                accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                onChange={handleFileChange}
                className="sr-only"
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="career-note" className="block text-xs font-semibold uppercase tracking-wider text-ink-secondary">
                Why Stratwings? (Brief Note)
              </label>
              <textarea
                id="career-note"
                rows={4}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Tell us about a campaign, reel, website, or design you're proud of..."
                className="mt-2 w-full rounded-2xl border border-line bg-canvas p-4 text-sm text-ink focus:border-ink focus:outline-none"
              />
            </div>

            {status === "error" && feedback ? (
              <p role="alert" className="text-sm font-medium text-accent-ink sm:col-span-2">
                {feedback}
              </p>
            ) : null}

            <div className="sm:col-span-2">
              <button
                type="submit"
                disabled={status === "submitting"}
                className="group inline-flex h-12 items-center gap-3 rounded-full bg-ink px-8 text-sm font-semibold text-on-dark transition-colors hover:bg-accent hover:text-ink disabled:opacity-60 cursor-pointer"
              >
                <span>
                  {status === "submitting" ? "Uploading Application..." : "Submit Application"}
                </span>
                <ElongatedArrow />
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

