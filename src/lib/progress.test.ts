import { beforeEach, describe, expect, it } from "vitest";
import { getLessonStatus, getProgress, markLessonComplete } from "./progress";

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

  it("deduplicates repeated lesson completions", () => {
    markLessonComplete("sound-and-note-names");
    const progress = markLessonComplete("sound-and-note-names");

    expect(progress.completedLessonIds).toEqual(["sound-and-note-names"]);
    expect(progress.currentLessonId).toBe("keyboard-and-pitch");
  });

  it("sanitizes invalid persisted progress data", () => {
    localStorage.setItem(
      "music-theory-learning-progress",
      JSON.stringify({
        currentLessonId: "not-a-lesson",
        completedLessonIds: ["keyboard-and-pitch", "not-a-lesson", 42]
      })
    );

    const progress = getProgress();

    expect(progress.currentLessonId).toBe("sound-and-note-names");
    expect(progress.completedLessonIds).toEqual(["keyboard-and-pitch"]);
  });

  it("reports lesson status from the current and completed lessons", () => {
    localStorage.setItem(
      "music-theory-learning-progress",
      JSON.stringify({
        currentLessonId: "keyboard-and-pitch",
        completedLessonIds: ["sound-and-note-names"]
      })
    );

    expect(getLessonStatus("sound-and-note-names")).toBe("已完成");
    expect(getLessonStatus("keyboard-and-pitch")).toBe("学习中");
    expect(getLessonStatus("rhythm-and-meter")).toBe("未开始");
  });
});
