"use client";

import * as React from "react";
import { getVisitorId } from "@/lib/visitor-id";

interface WorkLikesSnapshot {
  counts: Record<string, number>;
  likedIds: Set<string>;
}

const LOCAL_LIKES_KEY = "sw_work_liked_ids_v1";

let snapshot: WorkLikesSnapshot = {
  counts: {},
  likedIds: new Set<string>(),
};
let hydrated = false;
let fetchPromise: Promise<void> | null = null;
const listeners = new Set<() => void>();

function emit() {
  for (const listener of listeners) {
    listener();
  }
}

function readLocalLikedIds(): Set<string> {
  if (typeof window === "undefined") return new Set();
  try {
    const raw = window.localStorage.getItem(LOCAL_LIKES_KEY);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw) as unknown;
    if (Array.isArray(parsed)) {
      return new Set(parsed.map((v) => String(v)));
    }
  } catch {
    // Ignore localStorage restrictions
  }
  return new Set();
}

function saveLocalLikedIds(ids: Set<string>) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(LOCAL_LIKES_KEY, JSON.stringify(Array.from(ids)));
  } catch {
    // Ignore localStorage restrictions
  }
}

function ensureFetched() {
  if (typeof window === "undefined" || hydrated || fetchPromise) return;
  const localLiked = readLocalLikedIds();
  if (localLiked.size > 0) {
    snapshot = {
      counts: snapshot.counts,
      likedIds: localLiked,
    };
    emit();
  }

  const visitorId = getVisitorId();
  fetchPromise = fetch(`/api/work-likes?visitorId=${encodeURIComponent(visitorId)}`, {
    cache: "no-store",
  })
    .then(async (res) => {
      if (!res.ok) return;
      const json = (await res.json()) as {
        counts?: Record<string, number>;
        likedIds?: string[];
      };
      const mergedLiked = new Set<string>(json.likedIds ?? []);
      snapshot = {
        counts: json.counts ?? {},
        likedIds: mergedLiked,
      };
      saveLocalLikedIds(mergedLiked);
      hydrated = true;
      emit();
    })
    .catch(() => {
      // Retain local state on transient network error
    })
    .finally(() => {
      fetchPromise = null;
    });
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot(): WorkLikesSnapshot {
  return snapshot;
}

export function useWorkItemLike(meta: {
  itemId: string;
  itemTitle: string;
  itemTag: string;
  itemKind: "video" | "photo" | "website";
}) {
  const state = React.useSyncExternalStore(subscribe, getSnapshot, getSnapshot);

  React.useEffect(() => {
    ensureFetched();
  }, []);

  const liked = state.likedIds.has(meta.itemId);
  const count = state.counts[meta.itemId] ?? 0;

  const toggle = React.useCallback(async () => {
    const nextLiked = !snapshot.likedIds.has(meta.itemId);
    const nextLikedSet = new Set(snapshot.likedIds);
    if (nextLiked) nextLikedSet.add(meta.itemId);
    else nextLikedSet.delete(meta.itemId);

    const prevCount = snapshot.counts[meta.itemId] ?? 0;
    const optimisticCount = Math.max(0, prevCount + (nextLiked ? 1 : -1));

    snapshot = {
      counts: { ...snapshot.counts, [meta.itemId]: optimisticCount },
      likedIds: nextLikedSet,
    };
    saveLocalLikedIds(nextLikedSet);
    emit();

    try {
      const res = await fetch("/api/work-likes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          itemId: meta.itemId,
          itemTitle: meta.itemTitle,
          itemTag: meta.itemTag,
          itemKind: meta.itemKind,
          action: nextLiked ? "like" : "unlike",
          visitorId: getVisitorId(),
        }),
      });
      if (!res.ok) return;
      const json = (await res.json()) as { count?: number; liked?: boolean };
      if (typeof json.count === "number") {
        const syncedLiked = new Set(snapshot.likedIds);
        if (json.liked) syncedLiked.add(meta.itemId);
        else syncedLiked.delete(meta.itemId);
        snapshot = {
          counts: { ...snapshot.counts, [meta.itemId]: json.count },
          likedIds: syncedLiked,
        };
        saveLocalLikedIds(syncedLiked);
        emit();
      }
    } catch {
      // Keep optimistic state if offline
    }
  }, [meta.itemId, meta.itemKind, meta.itemTag, meta.itemTitle]);

  return { liked, count, toggle };
}

