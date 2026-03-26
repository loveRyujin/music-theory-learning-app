import { lessons } from "@/data/lessons";
import type { Lesson } from "@/types/course";

export function getOrderedLessons(): Lesson[] {
  return [...lessons].sort((left, right) => left.stage - right.stage);
}

export function getLessonById(lessonId: string): Lesson | undefined {
  return lessons.find((lesson) => lesson.id === lessonId);
}

export function getNextLessonId(lessonId: string): string | null {
  const orderedLessons = getOrderedLessons();
  const lessonIndex = orderedLessons.findIndex((lesson) => lesson.id === lessonId);

  if (lessonIndex === -1 || lessonIndex === orderedLessons.length - 1) {
    return null;
  }

  return orderedLessons[lessonIndex + 1].id;
}

export function getFirstLessonId(): string {
  return getOrderedLessons()[0].id;
}
