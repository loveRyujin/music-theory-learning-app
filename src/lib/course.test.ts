import { describe, expect, it } from "vitest";
import { getLessonById, getNextLessonId, getOrderedLessons } from "./course";

describe("course helpers", () => {
  it("returns lessons in the expected learning order", () => {
    const lessons = getOrderedLessons();

    expect(lessons[0].id).toBe("sound-and-note-names");
    expect(lessons.at(-1)?.id).toBe("chord-basics");
  });

  it("returns the next lesson id for a given lesson", () => {
    expect(getNextLessonId("keyboard-and-pitch")).toBe("rhythm-and-meter");
  });

  it("returns a lesson by id", () => {
    expect(getLessonById("scales-and-keys")?.title).toContain("音阶");
  });
});
