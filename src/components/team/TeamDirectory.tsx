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

interface DevFeedbackBoxProps {
  liked: boolean;
  likeCount: number;
  commentCount: number;
  liking: boolean;
  onToggleLike: () => void;
  onCommentSubmitted: (newCount: number) => void;
  variant: "card" | "dialog";
}

function DevFeedbackBox({
  liked,
  likeCount,
  commentCount,
  liking,
  onToggleLike,
  onCommentSubmitted,
  variant,
}: DevFeedbackBoxProps) {
  const [commentOpen, setCommentOpen] = React.useState(false);
  const [visitorName, setVisitorName] = React.useState("");
  const [commentText, setCommentText] = React.useState("");
  const [submitting, setSubmitting] = React.useState(false);
  const [feedbackError, setFeedbackError] = React.useState("");
  const [submittedNotice, setSubmittedNotice] = React.useState(false);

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

  const isDialog = variant === "dialog";

  return (
    <div
      className={
        isDialog
          ? "mt-6 rounded-[14px] border border-black/10 bg-[#F8F9FB] p-4 dark:border-white/12 dark:bg-white/[0.04]"
          : "mt-3 rounded-[12px] border border-black/10 bg-[#F8F9FB] p-3 dark:border-white/12 dark:bg-white/[0.04]"
      }
    >
      <p
        className={
          isDialog
            ? "text-[13.5px] leading-relaxed text-[#3F3F46] dark:text-white/75"
            : "text-[12px] leading-[1.45] text-[#555555] dark:text-white/70"
        }
      >
        If you like this website, drop a like — or tap the comment icon to share feedback.
      </p>

      <div className="mt-2.5 flex items-center gap-2">
        <button
          type="button"
          onClick={onToggleLike}
          disabled={liking}
          aria-pressed={liked}
          aria-label={liked ? "Unlike this website" : "Like this website"}
          className={`inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full border px-3 text-xs font-semibold ${
            liked
              ? "border-[#FF3B6B]/40 bg-[#FF3B6B]/10 text-[#E11D48] dark:border-[#FF3B6B]/50 dark:bg-[#FF3B6B]/15 dark:text-[#FF5C85]"
              : "border-black/15 bg-white text-[#0E0E11] hover:border-black/35 dark:border-white/15 dark:bg-white/[0.06] dark:text-white dark:hover:border-white/35"
          }`}
        >
          <Heart
            className={`h-3.5 w-3.5 ${liked ? "fill-[#FF3B6B] text-[#FF3B6B]" : ""}`}
            aria-hidden="true"
          />
          <span className="tabular-nums">{likeCount > 0 ? likeCount : "Like"}</span>
        </button>

        <button
          type="button"
          onClick={() => {
            setCommentOpen((prev) => !prev);
            setFeedbackError("");
          }}
          aria-expanded={commentOpen}
          aria-label={commentOpen ? "Hide feedback comment input" : "Add feedback comment"}
          className={`inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full border px-2.5 text-xs font-medium ${
            commentOpen
              ? "border-[#2257EB] bg-[#2257EB] text-white"
              : "border-black/15 bg-white text-[#0E0E11] hover:border-black/35 dark:border-white/15 dark:bg-white/[0.06] dark:text-white dark:hover:border-white/35"
          }`}
        >
          <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
          {commentCount > 0 ? <span className="tabular-nums">{commentCount}</span> : null}
        </button>

        {submittedNotice ? (
          <span className="inline-flex items-center gap-1 text-[11.5px] font-medium text-[#15803D] dark:text-[#4ADE80]">
            <Check className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Thanks!</span>
          </span>
        ) : null}
      </div>

      {commentOpen ? (
        <form onSubmit={handleCommentSubmit} className="mt-3 space-y-2">
          <input
            type="text"
            value={visitorName}
            onChange={(e) => setVisitorName(e.target.value)}
            maxLength={80}
            placeholder="Your name (optional)"
            aria-label="Your name (optional)"
            className="w-full rounded-[8px] border border-black/15 bg-white px-2.5 py-1.5 text-xs text-black placeholder:text-black/45 focus:border-[#2257EB] focus:outline-none dark:border-white/15 dark:bg-[#0D1322] dark:text-white dark:placeholder:text-white/40"
          />
          <div className="flex items-start gap-1.5">
            <textarea
              rows={2}
              required
              autoFocus
              maxLength={800}
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              placeholder="Share feedback on the site..."
              aria-label="Website feedback comment"
              className="min-w-0 flex-1 resize-none rounded-[8px] border border-black/15 bg-white px-2.5 py-1.5 text-xs text-black placeholder:text-black/45 focus:border-[#2257EB] focus:outline-none dark:border-white/15 dark:bg-[#0D1322] dark:text-white dark:placeholder:text-white/40"
            />
            <button
              type="submit"
              disabled={submitting}
              aria-label="Submit feedback comment"
              className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-[8px] bg-[#2257EB] text-white hover:bg-[#1A47CC] disabled:opacity-50"
            >
              <Send className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
          {feedbackError ? (
            <p role="alert" className="text-[11px] font-medium text-[#DC2626] dark:text-[#F87171]">
              {feedbackError}
            </p>
          ) : null}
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

                {member.id === DEV_MEMBER_ID ? (
                  <DevFeedbackBox
                    liked={siteLiked}
                    likeCount={siteLikeCount}
                    commentCount={siteCommentCount}
                    liking={liking}
                    onToggleLike={() => void handleToggleSiteLike()}
                    onCommentSubmitted={setSiteCommentCount}
                    variant="card"
                  />
                ) : null}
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
              className="fixed left-1/2 top-1/2 z-50 flex max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-5xl -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-[14px] bg-white text-black shadow-2xl focus:outline-none sm:w-[calc(100%-4rem)] md:h-[min(600px,calc(100dvh-4rem))] md:flex-row lg:rounded-[16px]"
            >
              {/* Left Portrait Column (42%) */}
              <div className="relative h-[38dvh] shrink-0 bg-[#E8E4DC] md:h-full md:w-[42%]">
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
                  <div className="flex h-full w-full items-center justify-center bg-[#F2F3F5]">
                    <span
                      aria-hidden="true"
                      className="select-none font-display text-[108px] font-bold leading-none tracking-[-0.04em] text-[#0E0E11]"
                    >
                      {selected.initialPlaceholder ?? selected.name.charAt(0)}
                    </span>
                  </div>
                )}
              </div>

              {/* Right Narrative Column (58%) */}
              <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-6 sm:p-8 md:flex md:flex-col lg:p-12">
                <div className="md:my-auto">
                  <Dialog.Title className="pr-10 font-display text-[26px] font-bold leading-[1.15] text-black sm:text-[36px] lg:text-[44px]">
                    {selected.name}
                  </Dialog.Title>
                  <Dialog.Description className="mt-2 text-sm uppercase leading-[1.4] tracking-[0.05em] text-black/70 sm:mt-3 sm:text-base">
                    {selected.role}
                  </Dialog.Description>
                  <div className="mt-5 space-y-4 text-[15px] leading-[1.6] text-black sm:mt-6 sm:text-base">
                    <p>{selected.bio}</p>
                    <p className="text-black/70">
                      Studio: {selected.office} · {selected.specialties.join(" · ")}
                    </p>
                  </div>

                  {selected.id === DEV_MEMBER_ID ? (
                    <DevFeedbackBox
                      liked={siteLiked}
                      likeCount={siteLikeCount}
                      commentCount={siteCommentCount}
                      liking={liking}
                      onToggleLike={() => void handleToggleSiteLike()}
                      onCommentSubmitted={setSiteCommentCount}
                      variant="dialog"
                    />
                  ) : null}
                </div>
              </div>

              {/* Clean Static Close Button */}
              <Dialog.Close asChild>
                <button
                  type="button"
                  aria-label="Close"
                  className="absolute right-3 top-3 z-10 flex size-10 cursor-pointer items-center justify-center rounded-full bg-white/90 text-black shadow-md hover:bg-black hover:text-white sm:right-4 sm:top-4"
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
