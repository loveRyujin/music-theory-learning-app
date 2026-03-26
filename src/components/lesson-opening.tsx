import React from "react";
import type { Lesson } from "@/types/course";

type LessonOpeningProps = {
  lesson: Lesson;
};

export function LessonOpening({ lesson }: LessonOpeningProps) {
  return (
    <section className="lesson-opening">
      <span className="note-label">老师先带你看</span>
      <p className="page-intro lesson-opening-copy">{lesson.opening}</p>

      <div className="lesson-goal-callout">
        <strong>这一节先记住</strong>
        <p>{lesson.goal}</p>
      </div>

      <p className="lesson-opening-path muted">{lesson.pathRole}</p>
    </section>
  );
}
