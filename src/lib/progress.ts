import { getFirstLessonId, getNextLessonId, getOrderedLessons } from "./course";
import { readLocalStorage, writeLocalStorage } from "./storage";
import type { LessonProgress } from "@/types/course";

const PROGRESS_STORAGE_KEY = "music-theory-learning-progress";

function getDefaultProgress(): LessonProgress {
  return {
    currentLessonId: getFirstLessonId(),
    completedLessonIds: []
  };
}

function sanitizeProgress(input: unknown): LessonProgress {
  const allowedIds = new Set(getOrderedLessons().map((lesson) => lesson.id));
  const fallback = getDefaultProgress();

  if (!input || typeof input !== "object") {
    return fallback;
  }

  const candidate = input as Partial<LessonProgress>;
  const completedLessonIds = Array.isArray(candidate.completedLessonIds)
    ? candidate.completedLessonIds.filter((lessonId): lessonId is string => typeof lessonId === "string" && allowedIds.has(lessonId))
    : [];

  const currentLessonId =
    typeof candidate.currentLessonId === "string" && allowedIds.has(candidate.currentLessonId)
      ? candidate.currentLessonId
      : fallback.currentLessonId;

  return {
    currentLessonId,
    completedLessonIds
  };
}

export function getProgress(): LessonProgress {
  const rawProgress = readLocalStorage(PROGRESS_STORAGE_KEY);

  if (!rawProgress) {
    return getDefaultProgress();
  }

  try {
    return sanitizeProgress(JSON.parse(rawProgress));
  } catch {
    return getDefaultProgress();
  }
}

export function saveProgress(progress: LessonProgress): LessonProgress {
  const sanitized = sanitizeProgress(progress);
  writeLocalStorage(PROGRESS_STORAGE_KEY, JSON.stringify(sanitized));
  return sanitized;
}

export function markLessonComplete(lessonId: string): LessonProgress {
  const currentProgress = getProgress();
  const completedLessonIds = Array.from(new Set([...currentProgress.completedLessonIds, lessonId]));
  const nextLessonId = getNextLessonId(lessonId);

  return saveProgress({
    currentLessonId: nextLessonId ?? lessonId,
    completedLessonIds
  });
}

export function getLessonStatus(lessonId: string): "未开始" | "学习中" | "已完成" {
  const progress = getProgress();

  if (progress.completedLessonIds.includes(lessonId)) {
    return "已完成";
  }

  if (progress.currentLessonId === lessonId) {
    return "学习中";
  }

  return "未开始";
}
