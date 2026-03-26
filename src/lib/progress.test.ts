import { beforeEach, describe, expect, it } from "vitest";
import { getProgress, markLessonComplete } from "./progress";

describe("progress storage", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("defaults to the first lesson when no progress exists", () => {
    const progress = getProgress();

    expect(progress.currentLessonId).toBe("sound-and-note-names");
    expect(progress.completedLessonIds).toEqual([]);
  });

  it("marks a lesson complete and advances current lesson", () => {
    const progress = markLessonComplete("sound-and-note-names");

    expect(progress.completedLessonIds).toContain("sound-and-note-names");
    expect(progress.currentLessonId).toBe("keyboard-and-pitch");
  });
});
