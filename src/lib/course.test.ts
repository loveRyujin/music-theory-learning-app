import { describe, expect, it } from "vitest";
import { getFirstLessonId, getLessonById, getNextLessonId, getOrderedLessons } from "./course";

describe("course helpers", () => {
  it("returns lessons in the expected learning order", () => {
    const lessons = getOrderedLessons();

    expect(lessons.map((lesson) => lesson.id)).toEqual([
      "sound-and-note-names",
      "keyboard-and-pitch",
      "rhythm-and-meter",
      "scales-and-keys",
      "chord-basics"
    ]);
  });

  it("returns the next lesson id for a given lesson", () => {
    expect(getNextLessonId("keyboard-and-pitch")).toBe("rhythm-and-meter");
    expect(getNextLessonId("chord-basics")).toBeNull();
    expect(getNextLessonId("missing-lesson")).toBeNull();
  });

  it("returns a lesson by id", () => {
    expect(getLessonById("scales-and-keys")?.title).toBe("音阶与调");
    expect(getLessonById("missing-lesson")).toBeUndefined();
  });

  it("returns the first lesson id for progress initialization", () => {
    expect(getFirstLessonId()).toBe("sound-and-note-names");
  });
});
