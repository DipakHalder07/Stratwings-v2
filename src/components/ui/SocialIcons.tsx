import * as React from "react";
import type { SocialLinkItem } from "@/types/common";

interface IconProps {
  className?: string;
}

export function InstagramLogoIcon({ className }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      className={className}
    >
      <rect
        x="2.5"
        y="2.5"
        width="19"
        height="19"
        rx="5.5"
        stroke="currentColor"
        strokeWidth="1.9"
      />
      <circle cx="12" cy="12" r="4.25" stroke="currentColor" strokeWidth="1.9" />
      <circle cx="17.5" cy="6.5" r="1.25" fill="currentColor" />
    </svg>
  );
}

export function FacebookLogoIcon({ className }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      className={className}
    >
      <path
        d="M15.5 3.5H13C10.5147 3.5 8.5 5.51472 8.5 8V10.5H6V14.2H8.5V21H12.3V14.2H15.1L15.7 10.5H12.3V8.2C12.3 7.4268 12.9268 6.8 13.7 6.8H15.5V3.5Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function LinkedInLogoIcon({ className }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      className={className}
    >
      <rect
        x="2.5"
        y="2.5"
        width="19"
        height="19"
        rx="4"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path
        d="M8 10.5V16.5M8 7.5V7.51M12 16.5V10.5M12 12.75C12 11.4 13.1 10.5 14.35 10.5C15.6 10.5 16.5 11.35 16.5 12.95V16.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function WhatsAppLogoIcon({ className }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      className={className}
    >
      <path
        d="M12 3.25C7.17 3.25 3.25 7.17 3.25 12C3.25 13.66 3.71 15.21 4.52 16.54L3.5 20.5L7.6 19.44C8.89 20.12 10.4 20.5 12 20.5C16.83 20.5 20.75 16.58 20.75 11.75C20.75 6.92 16.83 3.25 12 3.25Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M9.35 8.85C9.15 8.85 8.85 8.95 8.6 9.25C8.35 9.55 7.75 10.1 7.75 11.25C7.75 12.4 8.6 13.5 8.72 13.65C8.84 13.8 10.35 16.25 12.75 17.2C14.75 17.99 15.15 17.85 15.6 17.8C16.05 17.75 17 17.2 17.2 16.65C17.4 16.1 17.4 15.65 17.34 15.55C17.28 15.45 17.1 15.4 16.85 15.25C16.6 15.1 15.4 14.55 15.17 14.47C14.94 14.39 14.78 14.35 14.62 14.6C14.46 14.85 14 15.4 13.86 15.55C13.72 15.7 13.58 15.72 13.34 15.6C13.1 15.48 12.3 15.22 11.35 14.38C10.62 13.73 10.12 12.92 9.98 12.68C9.84 12.44 9.96 12.3 10.08 12.18C10.19 12.07 10.33 11.88 10.45 11.73C10.57 11.58 10.61 11.48 10.69 11.32C10.77 11.16 10.73 11.02 10.67 10.9C10.61 10.78 10.12 9.58 9.92 9.1C9.72 8.64 9.52 8.85 9.35 8.85Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function SocialPlatformIcon({
  platform,
  className = "h-3.5 w-3.5",
}: {
  platform: SocialLinkItem["platform"];
  className?: string;
}) {
  switch (platform) {
    case "instagram":
      return <InstagramLogoIcon className={className} />;
    case "facebook":
      return <FacebookLogoIcon className={className} />;
    case "linkedin":
      return <LinkedInLogoIcon className={className} />;
    case "whatsapp":
      return <WhatsAppLogoIcon className={className} />;
  }
}

