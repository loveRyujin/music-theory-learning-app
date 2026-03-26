"use client";

import React from "react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { getLessonById } from "@/lib/course";
import { getProgress } from "@/lib/progress";

export function ProgressSummary() {
  const [progress, setProgress] = useState(() => getProgress());

  useEffect(() => {
    setProgress(getProgress());
  }, []);

  const currentLesson = getLessonById(progress.currentLessonId);
  const nextLesson = currentLesson;

  return (
    <div className="stat-list">
      <section className="panel summary-card">
        <h2>学习进度</h2>
        <div className="stat-list">
          <div className="stat-item">
            <strong>已完成章节</strong>
            <span>{progress.completedLessonIds.length}</span>
          </div>
          <div className="stat-item">
            <strong>当前正在学</strong>
            <span>{currentLesson?.title ?? "声音与音名"}</span>
          </div>
          <div className="stat-item">
            <strong>下一节推荐</strong>
            <span>{nextLesson?.title ?? "声音与音名"}</span>
          </div>
        </div>
      </section>

      <Link className="primary-button" href={`/lesson/${progress.currentLessonId}`}>
        继续当前课程
      </Link>
    </div>
  );
}
