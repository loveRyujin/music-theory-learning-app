"use client";

import React from "react";
import { useEffect, useState } from "react";
import { getLessonById, getNextLessonId } from "@/lib/course";
import { getProgress } from "@/lib/progress";

export function CourseProgressNote() {
  const [progress, setProgress] = useState(() => getProgress());

  useEffect(() => {
    setProgress(getProgress());
  }, []);

  const currentLesson = getLessonById(progress.currentLessonId);
  const nextLesson = progress.currentLessonId ? getLessonById(getNextLessonId(progress.currentLessonId) ?? "") : undefined;

  return (
    <aside className="course-progress-note panel" aria-label="课程路线提示">
      <span className="note-label">路线提示</span>
      <p className="course-progress-copy muted">
        只看现在该落在哪一站，以及下一站会往哪边走，不把这里做成仪表盘。
      </p>
      <div className="course-progress-grid">
        <div className="course-progress-step">
          <strong>当前步骤</strong>
          <span>{currentLesson?.title ?? "声音与音名"}</span>
        </div>
        <div className="course-progress-step">
          <strong>下一步</strong>
          <span>{nextLesson?.title ?? "路线末尾"}</span>
        </div>
      </div>
    </aside>
  );
}
