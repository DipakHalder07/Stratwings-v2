const STORAGE_KEY = "sw-announcement-dismissed";
const DISMISSED = "dismissed";

/**
 * Runs before first paint so a closed bar never flashes on refresh. The stored value is the month,
 * so the next month's announcement shows again. Styled by `html[data-announcement]` in globals.css.
 */
export function getAnnouncementScript(monthLabel: string): string {
  return `try{if(localStorage.getItem(${JSON.stringify(STORAGE_KEY)})===${JSON.stringify(monthLabel)})document.documentElement.dataset.announcement=${JSON.stringify(DISMISSED)}}catch{}`;
}

export function rememberAnnouncementDismissed(monthLabel: string): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, monthLabel);
  } catch {
    // Storage can be blocked; the bar still closes for this visit
  }
}

export function hideAnnouncement(): void {
  document.documentElement.dataset.announcement = DISMISSED;
}
