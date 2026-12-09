"use client";

import * as React from "react";
import { CheckCircle2, Upload } from "lucide-react";
import type { CareerRole } from "@data/careers";
import { SITE_CONFIG } from "@data/site";
import { ElongatedArrow } from "@/components/ui/ElongatedArrow";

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
  const [selectedRole, setSelectedRole] = React.useState<string>(
    roles[0]?.title ?? "General Application"
  );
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
    <div className="space-y-20">
      {/* Direct Recruitment Note + Clean Monochrome Open Roles List */}
      <div>
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <h2 className="text-[28px] font-bold leading-[1.2] text-black sm:text-[36px] lg:text-[42px]">
            Current openings across studios
          </h2>
          <p className="text-sm text-[#555555]">
            Or send your CV directly to{" "}
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="font-semibold text-black underline underline-offset-4"
            >
              {SITE_CONFIG.email}
            </a>
          </p>
        </div>

        <div className="divide-y divide-black/15 border-t border-b border-black/15">
          {roles.map((role) => (
            <article key={role.slug} className="py-8 sm:py-10">
              <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-start">
                <div className="max-w-3xl">
                  <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#555555]">
                    {role.department} · {role.location} · {role.experience}
                  </p>

                  <h3 className="mt-2 text-2xl font-bold leading-[1.3] text-black sm:text-[28px]">
                    {role.title}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-[1.6] text-[#333333]">
                    {role.summary}
                  </p>

                  <div className="mt-6 grid gap-6 sm:grid-cols-2">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.1em] text-black">
                        What you&apos;ll own
                      </p>
                      <ul className="mt-2.5 list-disc space-y-1.5 pl-4 text-sm leading-[1.55] text-[#333333]">
                        {role.responsibilities.map((r) => (
                          <li key={r}>{r}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.1em] text-black">
                        What we look for
                      </p>
                      <ul className="mt-2.5 list-disc space-y-1.5 pl-4 text-sm leading-[1.55] text-[#333333]">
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
                  className="inline-flex h-12 shrink-0 items-center justify-center gap-2.5 rounded-[10px] border border-[#2B2B31] bg-gradient-to-b from-[#2B2B31] to-[#111114] px-7 text-sm font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_10px_24px_-8px_rgba(0,0,0,0.48)] hover:from-[#36363D] hover:to-[#18181D] cursor-pointer"
                >
                  <span>Apply Now</span>
                  <ElongatedArrow />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Minimalist Underline Portfolio & Resume Application Form */}
      <div ref={formRef} id="apply" className="max-w-3xl pb-6">
        <h2 className="text-[24px] font-bold leading-[1.2] text-black sm:text-[32px]">
          Send your portfolio &amp; resume
        </h2>
        <p className="mt-2 text-[15px] leading-[1.6] text-[#333333]">
          Don&apos;t see your exact title? Choose &ldquo;General Application&rdquo; and show
          us what you&apos;ve built, shot, or scaled.
        </p>

        {status === "success" ? (
          <div
            role="status"
            className="mt-8 border border-black/20 bg-[#f7f7f7] p-6 sm:p-8"
          >
            <CheckCircle2 className="h-6 w-6 text-black" aria-hidden="true" />
            <h3 className="mt-3 text-xl font-bold text-black">
              Application Sent!
            </h3>
            <p className="mt-1.5 text-[15px] leading-[1.6] text-[#333333]">{feedback}</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-10 grid gap-7 sm:grid-cols-2">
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
              <label htmlFor="career-role" className="block text-[15px] font-medium text-black">
                Role Applying For <span className="text-[#2257EB]">*</span>
              </label>
              <select
                id="career-role"
                value={selectedRole}
                onChange={(e) => setSelectedRole(e.target.value)}
                className="mt-1.5 w-full border-b border-black/30 bg-transparent px-0 py-2.5 text-base text-black focus:border-black focus:outline-none"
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
              <label
                htmlFor="career-location"
                className="block text-[15px] font-medium text-black"
              >
                Preferred Studio
              </label>
              <select
                id="career-location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="mt-1.5 w-full border-b border-black/30 bg-transparent px-0 py-2.5 text-base text-black focus:border-black focus:outline-none"
              >
                <option value="Siliguri">Siliguri Studio</option>
                <option value="Bangalore">Bangalore Office</option>
                <option value="Hybrid / Remote">Hybrid / Open to Relocate</option>
              </select>
            </div>

            <div>
              <label htmlFor="career-name" className="block text-[15px] font-medium text-black">
                Your Name <span className="text-[#2257EB]">*</span>
              </label>
              <input
                id="career-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your full name"
                className="mt-1.5 w-full border-b border-black/30 bg-transparent px-0 py-2.5 text-base text-black placeholder:text-black/45 focus:border-black focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="career-email" className="block text-[15px] font-medium text-black">
                Your Email <span className="text-[#2257EB]">*</span>
              </label>
              <input
                id="career-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@email.com"
                className="mt-1.5 w-full border-b border-black/30 bg-transparent px-0 py-2.5 text-base text-black placeholder:text-black/45 focus:border-black focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="career-phone" className="block text-[15px] font-medium text-black">
                Phone / WhatsApp
              </label>
              <input
                id="career-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98XXX XXXXX"
                className="mt-1.5 w-full border-b border-black/30 bg-transparent px-0 py-2.5 text-base text-black placeholder:text-black/45 focus:border-black focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="career-portfolio"
                className="block text-[15px] font-medium text-black"
              >
                Portfolio / Reels Drive / LinkedIn URL
              </label>
              <input
                id="career-portfolio"
                type="url"
                value={portfolioUrl}
                onChange={(e) => setPortfolioUrl(e.target.value)}
                placeholder="https://..."
                className="mt-1.5 w-full border-b border-black/30 bg-transparent px-0 py-2.5 text-base text-black placeholder:text-black/45 focus:border-black focus:outline-none"
              />
            </div>

            {/* Clean Hairline Resume Upload */}
            <div className="sm:col-span-2">
              <label
                htmlFor="career-resume"
                className="block text-[15px] font-medium text-black"
              >
                Resume / CV (PDF, DOC, DOCX, max 5 MB) <span className="text-[#2257EB]">*</span>
              </label>
              <label
                htmlFor="career-resume"
                className="mt-2.5 flex cursor-pointer items-center justify-between gap-4 border border-dashed border-black/30 bg-[#fafafa] px-5 py-4 hover:border-black"
              >
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/15 bg-white text-black">
                    <Upload className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-black">
                      {resumeFile ? resumeFile.name : "Choose resume file"}
                    </p>
                    <p className="text-xs text-[#666666]">
                      {resumeFile
                        ? `${(resumeFile.size / 1024).toFixed(0)} KB ready to upload`
                        : "PDF, DOC, or DOCX up to 5 MB"}
                    </p>
                  </div>
                </div>
                <span className="rounded-full border border-black/25 bg-white px-4 py-1.5 text-xs font-medium text-black">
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
              <label htmlFor="career-note" className="block text-[15px] font-medium text-black">
                Why Stratwings? (Brief Note)
              </label>
              <textarea
                id="career-note"
                rows={3}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Tell us about a campaign, reel, website, or design you're proud of..."
                className="mt-1.5 w-full resize-y border-b border-black/30 bg-transparent px-0 py-2.5 text-base text-black placeholder:text-black/45 focus:border-black focus:outline-none"
              />
            </div>

            {status === "error" && feedback ? (
              <p role="alert" className="text-sm font-medium text-[#1A47CC] sm:col-span-2">
                {feedback}
              </p>
            ) : null}

            <div className="sm:col-span-2">
              <button
                type="submit"
                disabled={status === "submitting"}
                className="inline-flex h-12 items-center justify-center gap-2.5 rounded-[10px] border border-[#2B2B31] bg-gradient-to-b from-[#2B2B31] to-[#111114] px-8 text-sm font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_10px_24px_-8px_rgba(0,0,0,0.48)] hover:from-[#36363D] hover:to-[#18181D] disabled:opacity-50 cursor-pointer"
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
