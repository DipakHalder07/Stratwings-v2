export const VIDEO_AUDIO_CLAIM_EVENT = "stratwings:audio-claim";

/**
 * Broadcasts that a specific video instance is now active with sound so all
 * other playing VideoPlayer / ShowreelModal instances mute immediately.
 */
export function claimVideoAudio(sourceId: string): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent<{ id: string }>(VIDEO_AUDIO_CLAIM_EVENT, {
      detail: { id: sourceId },
    })
  );
}

