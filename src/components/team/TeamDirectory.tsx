"use client";

import * as React from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { Check, Heart, MessageCircle, Send, X } from "lucide-react";
import type { TeamMember } from "@data/team";
import { SkeletonImage } from "@/components/shared/SkeletonImage";
import { useSmoothScroll } from "@/components/layout/SmoothScrollProvider";
import { getVisitorId } from "@/lib/visitor-id";

interface TeamDirectoryProps {
  members: TeamMember[];
}

const DEV_MEMBER_ID = "dipak-halder";
const SITE_LIKED_STORAGE_KEY = "sw_site_liked_v1";
const BURST_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315];

function LinkedInBadgeIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className="h-[18px] w-[18px]"
    >
      <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z" />
    </svg>
  );
}

/** Pretend client chat, right-hand bubbles belong to the team member. */
function MemberChat({ name, messages }: { name: string; messages: NonNullable<TeamMember["chat"]> }) {
  return (
    <ul
      aria-label={`A typical chat with ${name}`}
      className="flex flex-col gap-1.5 rounded-[16px] bg-[#F2F4F8] p-3.5 text-[14px] leading-[1.4] dark:bg-white/[0.05]"
    >
      {messages.map((message) => {
        const isMember = message.from === "member";
        return (
          <li
            key={message.text}
            className={`w-fit max-w-[85%] px-3.5 py-2 ${
              isMember
                ? "ml-auto rounded-[16px] rounded-br-[4px] bg-[#2257EB] text-white"
                : "rounded-[16px] rounded-bl-[4px] bg-white text-black dark:bg-[#1C2740] dark:text-white"
            }`}
          >
            <span className="sr-only">{isMember ? `${name}: ` : "Client: "}</span>
            {message.text}
          </li>
        );
      })}
    </ul>
  );
}

interface DevFeedbackActionsProps {
  liked: boolean;
  likeCount: number;
  commentCount: number;
  liking: boolean;
  onToggleLike: () => void;
  onCommentSubmitted: (newCount: number) => void;
}

function DevFeedbackActions({
  liked,
  likeCount,
  commentCount,
  liking,
  onToggleLike,
  onCommentSubmitted,
}: DevFeedbackActionsProps) {
  const [commentOpen, setCommentOpen] = React.useState(false);
  const [visitorName, setVisitorName] = React.useState("");
  const [commentText, setCommentText] = React.useState("");
  const [submitting, setSubmitting] = React.useState(false);
  const [feedbackError, setFeedbackError] = React.useState("");
  const [submittedNotice, setSubmittedNotice] = React.useState(false);
  const [bursting, setBursting] = React.useState(false);
  const burstTimerRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    return () => {
      if (burstTimerRef.current) window.clearTimeout(burstTimerRef.current);
    };
  }, []);

  const handleLikeClick = () => {
    if (!liked) {
      setBursting(true);
      if (burstTimerRef.current) window.clearTimeout(burstTimerRef.current);
      burstTimerRef.current = window.setTimeout(() => setBursting(false), 680);
    }
    onToggleLike();
  };

  const handleCommentSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = commentText.trim();
    if (trimmed.length < 2) {
      setFeedbackError("Please write a short feedback comment.");
      return;
    }

    setSubmitting(true);
    setFeedbackError("");
    try {
      const res = await fetch("/api/dev-feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "comment",
          name: visitorName.trim(),
          comment: trimmed,
        }),
      });
      const json = (await res.json().catch(() => null)) as {
        ok?: boolean;
        commentCount?: number;
        error?: string;
      } | null;

      if (!res.ok) {
        setFeedbackError(json?.error || "Could not send feedback. Please try again.");
        setSubmitting(false);
        return;
      }

      if (typeof json?.commentCount === "number") {
        onCommentSubmitted(json.commentCount);
      }
      setVisitorName("");
      setCommentText("");
      setCommentOpen(false);
      setSubmittedNotice(true);
      window.setTimeout(() => setSubmittedNotice(false), 3500);
    } catch {
      setFeedbackError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mt-5 border-t border-black/10 pt-5 dark:border-white/10">
      <div className="flex flex-wrap items-center gap-3">
        {/* Big Modern Animated Like Button (Stratwings logo-corner silhouette + liquid wave / burst) */}
        <button
          type="button"
          onClick={handleLikeClick}
          disabled={liking}
          aria-pressed={liked}
          aria-label={liked ? "Unlike this website" : "Like this website"}
          className={`relative inline-flex h-[52px] cursor-pointer items-center justify-center gap-2.5 overflow-hidden rounded-tl-[20px] rounded-tr-[5px] rounded-br-[20px] rounded-bl-[5px] px-7 font-display text-[15px] font-semibold tracking-[-0.01em] select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2257EB] disabled:opacity-60 ${
            liked
              ? "border border-[#FF3B6B]/50 bg-gradient-to-r from-[#E11D48] via-[#FF3B6B] to-[#FB7185] text-white shadow-[0_12px_28px_-10px_rgba(255,59,107,0.65)]"
              : "sw-btn-liquid border border-[#2257EB]/30 bg-white text-[#0E172A] hover:border-[#2257EB]/60 dark:border-[#3B82F6]/45 dark:bg-[#131B2E] dark:text-white dark:hover:border-[#60A5FA]"
          }`}
        >
          {!liked ? (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]"
            >
              <span className="sw-liquid-fill absolute inset-0 bg-gradient-to-t from-[#BFDBFE] via-[#DBEAFE] to-[#EFF6FF] text-[#EFF6FF] dark:from-[#1D4ED8] dark:via-[#2563EB] dark:to-[#3B82F6] dark:text-[#3B82F6]">
                <svg
                  viewBox="0 0 240 24"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  className="sw-liquid-wave absolute -top-5 left-0 h-6 w-[200%]"
                >
                  <path
                    d="M0 12C20 2 40 2 60 12s40 10 60 0 40-10 60 0 40 10 60 0v12H0Z"
                    fill="currentColor"
                  />
                </svg>
              </span>
            </span>
          ) : null}

          <span className="relative z-10 inline-flex items-center gap-2.5">
            <span className="relative inline-flex items-center justify-center">
              {BURST_ANGLES.map((angle) => (
                <span
                  key={angle}
                  aria-hidden="true"
                  className={`sw-dev-spark ${bursting ? "is-burst" : ""}`}
                  style={{ "--a": `${angle}deg` } as React.CSSProperties}
                />
              ))}
              <Heart
                className={`h-5 w-5 ${
                  liked
                    ? "sw-dev-heart-pop fill-white text-white"
                    : "text-[#FF3B6B]"
                }`}
                aria-hidden="true"
              />
            </span>
            <span>{liked ? "Liked this site" : "Like this site"}</span>
            {likeCount > 0 ? (
              <span
                className={`inline-flex min-w-[26px] items-center justify-center rounded-full px-2 py-0.5 text-xs font-bold tabular-nums ${
                  liked
                    ? "bg-white/25 text-white"
                    : "bg-[#2257EB]/10 text-[#2257EB] dark:bg-white/15 dark:text-white"
                }`}
              >
                {likeCount}
              </span>
            ) : null}
          </span>
        </button>

        {/* Icon-Only Feedback Trigger with Modern Hover Tooltip */}
        <div className="sw-dev-tip-wrap relative inline-flex">
          <span
            role="tooltip"
            className="sw-dev-tooltip absolute bottom-full left-1/2 z-20 mb-2.5 whitespace-nowrap rounded-full bg-[#0E172A] px-3.5 py-1.5 font-display text-xs font-medium text-white shadow-[0_12px_28px_-8px_rgba(14,23,42,0.5)] dark:bg-white dark:text-[#0E172A]"
          >
            {commentOpen ? "Close feedback" : "Any feedback?"}
            <span
              aria-hidden="true"
              className="absolute left-1/2 top-full -mt-1 h-2 w-2 -translate-x-1/2 rotate-45 bg-[#0E172A] dark:bg-white"
            />
          </span>

          <button
            type="button"
            onClick={() => {
              setCommentOpen((prev) => !prev);
              setFeedbackError("");
            }}
            aria-expanded={commentOpen}
            aria-label={commentOpen ? "Close feedback comment input" : "Any feedback? Add a comment"}
            className={`relative inline-flex h-[52px] w-[52px] cursor-pointer items-center justify-center rounded-tl-[18px] rounded-tr-[5px] rounded-br-[18px] rounded-bl-[5px] border focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2257EB] ${
              commentOpen
                ? "border-[#2257EB] bg-[#2257EB] text-white"
                : "border-black/15 bg-[#F8F9FB] text-[#0E0E11] hover:border-[#2257EB]/50 hover:text-[#2257EB] dark:border-white/15 dark:bg-white/[0.06] dark:text-white dark:hover:border-[#60A5FA]/60 dark:hover:text-[#60A5FA]"
            }`}
          >
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
            {commentCount > 0 ? (
              <span className="absolute -right-1.5 -top-1.5 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#2257EB] px-1 text-[10px] font-bold tabular-nums text-white ring-2 ring-white dark:ring-[#0D1322]">
                {commentCount}
              </span>
            ) : null}
          </button>
        </div>

        {submittedNotice ? (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#16A34A]/10 px-3 py-1.5 text-xs font-semibold text-[#15803D] dark:bg-[#4ADE80]/15 dark:text-[#4ADE80]">
            <Check className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Got it. You&apos;re a legend!</span>
          </span>
        ) : null}
      </div>

      {/* Expandable Modern Feedback Comment Box */}
      {commentOpen ? (
        <form
          onSubmit={handleCommentSubmit}
          className="mt-4 space-y-3 rounded-[16px] border border-black/10 bg-[#F8F9FB] p-4 dark:border-white/12 dark:bg-white/[0.04]"
        >
          <input
            type="text"
            value={visitorName}
            onChange={(e) => setVisitorName(e.target.value)}
            maxLength={80}
            placeholder="Your name (optional)"
            aria-label="Your name (optional)"
            className="w-full rounded-[10px] border border-black/12 bg-white px-3.5 py-2 text-sm text-black placeholder:text-black/45 focus:border-[#2257EB] focus:outline-none dark:border-white/15 dark:bg-[#0A0F1D] dark:text-white dark:placeholder:text-white/40"
          />
          <textarea
            rows={2}
            required
            autoFocus
            maxLength={800}
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            placeholder="Love it? Hate the font? Tell me."
            aria-label="Website feedback comment"
            className="w-full resize-none rounded-[10px] border border-black/12 bg-white px-3.5 py-2.5 text-sm text-black placeholder:text-black/45 focus:border-[#2257EB] focus:outline-none dark:border-white/15 dark:bg-[#0A0F1D] dark:text-white dark:placeholder:text-white/40"
          />
          <div className="flex items-center justify-between gap-3">
            {feedbackError ? (
              <p role="alert" className="text-xs font-medium text-[#DC2626] dark:text-[#F87171]">
                {feedbackError}
              </p>
            ) : (
              <span className="text-xs text-[#66666E] dark:text-white/50">
                Straight to Dipak. No middleman.
              </span>
            )}
            <button
              type="submit"
              disabled={submitting}
              aria-label="Submit feedback comment"
              className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-tl-[16px] rounded-tr-[4px] rounded-br-[16px] rounded-bl-[4px] bg-gradient-to-r from-[#1D4ED8] via-[#2257EB] to-[#3B82F6] px-4 font-display text-xs font-semibold text-white disabled:opacity-50"
            >
              <Send className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{submitting ? "Sending..." : "Send Feedback"}</span>
            </button>
          </div>
        </form>
      ) : null}
    </div>
  );
}

export function TeamDirectory({ members }: TeamDirectoryProps) {
  const [selected, setSelected] = React.useState<TeamMember | null>(null);
  const { stopScroll, startScroll } = useSmoothScroll();

  const [siteLiked, setSiteLiked] = React.useState(false);
  const [siteLikeCount, setSiteLikeCount] = React.useState(0);
  const [siteCommentCount, setSiteCommentCount] = React.useState(0);
  const [liking, setLiking] = React.useState(false);

  React.useEffect(() => {
    if (selected) stopScroll();
    else startScroll();
    return () => startScroll();
  }, [selected, stopScroll, startScroll]);

  React.useEffect(() => {
    let active = true;
    const visitorId = getVisitorId();
    void (async () => {
      try {
        const res = await fetch(
          `/api/dev-feedback?visitorId=${encodeURIComponent(visitorId)}`,
          { cache: "no-store" }
        );
        if (!res.ok || !active) return;
        const json = (await res.json()) as {
          likeCount?: number;
          commentCount?: number;
          liked?: boolean;
        };
        if (!active) return;
        if (typeof json.likeCount === "number") setSiteLikeCount(json.likeCount);
        if (typeof json.commentCount === "number") setSiteCommentCount(json.commentCount);
        if (typeof json.liked === "boolean") {
          setSiteLiked(json.liked);
          try {
            window.localStorage.setItem(SITE_LIKED_STORAGE_KEY, json.liked ? "1" : "0");
          } catch {
            // Ignore localStorage restrictions
          }
        }
      } catch {
        // Ignore network errors on initial hydration
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  const handleToggleSiteLike = React.useCallback(async () => {
    if (liking) return;
    const nextLiked = !siteLiked;
    setSiteLiked(nextLiked);
    setSiteLikeCount((prev) => Math.max(0, prev + (nextLiked ? 1 : -1)));
    setLiking(true);

    try {
      const res = await fetch("/api/dev-feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "like",
          action: nextLiked ? "like" : "unlike",
          visitorId: getVisitorId(),
        }),
      });
      if (res.ok) {
        const json = (await res.json()) as { liked?: boolean; likeCount?: number };
        if (typeof json.liked === "boolean") setSiteLiked(json.liked);
        if (typeof json.likeCount === "number") setSiteLikeCount(json.likeCount);
        try {
          window.localStorage.setItem(SITE_LIKED_STORAGE_KEY, nextLiked ? "1" : "0");
        } catch {
          // Ignore localStorage restrictions
        }
      }
    } catch {
      // Keep optimistic state if request fails
    } finally {
      setLiking(false);
    }
  }, [liking, siteLiked]);

  return (
    <section
      aria-labelledby="team-directory-heading"
      className="relative z-[1] bg-white pb-20 pt-14 sm:pb-24 sm:pt-20 md:pb-28 md:pt-24"
    >
      <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-9 lg:px-14">
        <h1
          id="team-directory-heading"
          className="text-center font-display text-[32px] font-semibold leading-[1.15] tracking-[-0.025em] text-[#0E0E11] sm:text-[40px] lg:text-[46px]"
        >
          The humans behind the pixels
        </h1>

        <ul className="mt-10 grid grid-cols-1 gap-x-5 gap-y-8 sm:mt-12 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4 lg:gap-y-10 xl:gap-x-6">
          {members.map((member, index) => (
            <li key={member.id}>
              <article className="flex flex-col">
                <button
                  type="button"
                  aria-haspopup="dialog"
                  aria-label={`View bio for ${member.name}, ${member.role}`}
                  onClick={() => setSelected(member)}
                  className="relative aspect-square w-full cursor-pointer overflow-hidden rounded-[16px] bg-[#E8E4DC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E0E11]"
                >
                  {member.photo ? (
                    <SkeletonImage
                      src={member.photo.src}
                      alt={member.photo.alt}
                      fill
                      loading={index < 4 ? "eager" : "lazy"}
                      skeletonTone="light"
                      skeletonSize="md"
                      sizes="(min-width: 1024px) 23vw, (min-width: 640px) 45vw, 92vw"
                      className="object-cover object-top"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center border border-black/10 bg-[#F2F3F5]">
                      <span
                        aria-hidden="true"
                        className="select-none font-display text-[88px] font-bold leading-none tracking-[-0.04em] text-[#0E0E11] sm:text-[96px]"
                      >
                        {member.initialPlaceholder ?? member.name.charAt(0)}
                      </span>
                    </div>
                  )}
                </button>

                {/* Clean Nameplate Below Image matching /about Founders Layout */}
                <div className="mt-4 flex items-start justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setSelected(member)}
                    className="min-w-0 cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E0E11]"
                  >
                    <h2 className="font-display text-[18px] font-bold leading-snug text-black sm:text-[19px]">
                      {member.name}
                    </h2>
                    <p className="mt-0.5 truncate text-sm text-[#66666E]">
                      {member.role}
                    </p>
                  </button>

                  {member.linkedinUrl ? (
                    <a
                      href={member.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${member.name} on LinkedIn`}
                      className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[4px] text-[#0E0E11]/70 hover:text-black focus-visible:outline-2 focus-visible:outline-[#0E0E11]"
                    >
                      <LinkedInBadgeIcon />
                    </a>
                  ) : null}
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>

      {/* Accessible Team Member Bio Dialog */}
      <Dialog.Root
        open={Boolean(selected)}
        onOpenChange={(open) => {
          if (!open) setSelected(null);
        }}
      >
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-black/60 backdrop-blur-[2px]" />
          {selected ? (
            <Dialog.Content
              data-cursor="native"
              className={`fixed left-1/2 top-1/2 z-50 flex max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-5xl -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-[14px] bg-white text-black shadow-2xl focus:outline-none dark:border dark:border-white/12 dark:bg-[#0D1322] dark:text-white sm:w-[calc(100%-4rem)] md:flex-row lg:rounded-[16px] ${
                selected.chat
                  ? "md:h-[min(690px,calc(100dvh-2rem))]"
                  : "md:h-[min(600px,calc(100dvh-4rem))]"
              }`}
            >
              {/* Left Portrait Column (42%) */}
              <div className="relative h-[38dvh] shrink-0 bg-[#E8E4DC] dark:bg-[#131B2E] md:h-full md:w-[42%]">
                {selected.photo ? (
                  <SkeletonImage
                    src={selected.photo.src}
                    alt={selected.photo.alt}
                    fill
                    priority
                    loading="eager"
                    skeletonTone="light"
                    skeletonSize="md"
                    sizes="(min-width: 768px) 45vw, 100vw"
                    className="object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-[#F2F3F5] dark:bg-[#131B2E]">
                    <span
                      aria-hidden="true"
                      className="select-none font-display text-[108px] font-bold leading-none tracking-[-0.04em] text-[#0E0E11] dark:text-white"
                    >
                      {selected.initialPlaceholder ?? selected.name.charAt(0)}
                    </span>
                  </div>
                )}
              </div>

              {/* Right Narrative Column (58%) */}
              <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-6 sm:p-8 md:flex md:flex-col lg:p-12">
                <div className="md:my-auto">
                  <Dialog.Title className="pr-10 font-display text-[26px] font-bold leading-[1.15] text-black dark:text-white sm:text-[36px] lg:text-[44px]">
                    {selected.name}
                  </Dialog.Title>
                  <Dialog.Description className="mt-2 text-sm uppercase leading-[1.4] tracking-[0.05em] text-black/70 dark:text-white/65 sm:mt-3 sm:text-base">
                    {selected.role}
                  </Dialog.Description>
                  <div className="mt-5 space-y-4 text-[15px] leading-[1.6] text-black dark:text-white/90 sm:mt-6 sm:text-base">
                    {selected.tagline ? (
                      <p className="font-display text-[21px] font-medium leading-[1.25] tracking-[-0.02em] text-balance text-[#2257EB] dark:text-[#7DA7FF] sm:text-[24px]">
                        {selected.tagline}
                      </p>
                    ) : null}
                    <p>{selected.bio}</p>
                    {selected.chat ? (
                      <MemberChat name={selected.name} messages={selected.chat} />
                    ) : (
                      <p className="text-black/70 dark:text-white/60">
                        Studio: {selected.office} · {selected.specialties.join(" · ")}
                      </p>
                    )}
                  </div>

                  {selected.chat ? (
                    <ul aria-label="Skills" className="mt-5 flex flex-wrap gap-2">
                      {selected.specialties.map((skill) => (
                        <li
                          key={skill}
                          className="rounded-full border border-black/12 px-3 py-1 text-[13px] font-medium text-black/75 dark:border-white/15 dark:text-white/75"
                        >
                          {skill}
                        </li>
                      ))}
                    </ul>
                  ) : null}

                  {selected.id === DEV_MEMBER_ID ? (
                    <DevFeedbackActions
                      liked={siteLiked}
                      likeCount={siteLikeCount}
                      commentCount={siteCommentCount}
                      liking={liking}
                      onToggleLike={() => void handleToggleSiteLike()}
                      onCommentSubmitted={setSiteCommentCount}
                    />
                  ) : null}
                </div>
              </div>

              {/* Clean Static Close Button */}
              <Dialog.Close asChild>
                <button
                  type="button"
                  aria-label="Close"
                  className="absolute right-3 top-3 z-10 flex size-10 cursor-pointer items-center justify-center rounded-full bg-white/90 text-black shadow-md hover:bg-black hover:text-white dark:bg-[#162038]/90 dark:text-white dark:hover:bg-white dark:hover:text-black sm:right-4 sm:top-4"
                >
                  <X className="size-5" aria-hidden="true" />
                </button>
              </Dialog.Close>
            </Dialog.Content>
          ) : null}
        </Dialog.Portal>
      </Dialog.Root>
    </section>
  );
}
