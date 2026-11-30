import type { ProgressMap } from "./types";

const KEY = "pca-study-progress-v1";

export function loadProgress(): ProgressMap {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as ProgressMap;
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

export function saveProgress(map: ProgressMap): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(KEY, JSON.stringify(map));
}

export function progressStats(map: ProgressMap, total: number) {
  const entries = Object.values(map);
  const seen = entries.filter((e) => e.seen).length;
  const bookmarked = entries.filter((e) => e.bookmarked).length;
  const answered = entries.filter((e) => typeof e.correct === "boolean").length;
  const correct = entries.filter((e) => e.correct === true).length;
  return {
    total,
    seen,
    bookmarked,
    answered,
    correct,
    accuracy: answered ? Math.round((correct / answered) * 100) : 0,
  };
}
