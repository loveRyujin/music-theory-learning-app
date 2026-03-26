"use client";

import React from "react";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { getOrderedLessons } from "@/lib/course";
import { getLessonStatus } from "@/lib/progress";
import { StatusPill } from "./status-pill";

export function CourseTimeline() {
  const lessons = useMemo(() => getOrderedLessons(), []);
  const [statuses, setStatuses] = useState<Record<string, "未开始" | "学习中" | "已完成">>(() =>
    Object.fromEntries(lessons.map((lesson) => [lesson.id, getLessonStatus(lesson.id)]))
  );

  useEffect(() => {
    setStatuses(Object.fromEntries(lessons.map((lesson) => [lesson.id, getLessonStatus(lesson.id)])));
  }, [lessons]);

  return (
    <div className="timeline">
      {lessons.map((lesson, index) => (
        <article key={lesson.id} className="timeline-item">
          <div className="timeline-top">
            <div className="timeline-heading">
              <span className="timeline-index" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <div className="timeline-stage">Stage {lesson.stage}</div>
                <h3 className="timeline-title">{lesson.title}</h3>
              </div>
            </div>
            <StatusPill status={statuses[lesson.id] ?? "未开始"} />
          </div>
          <p className="muted">{lesson.summary}</p>
          <p className="timeline-path-role">
            <span className="timeline-path-label">为什么现在学</span>
            <span>{lesson.pathRole}</span>
          </p>
          <Link className="timeline-link" href={`/lesson/${lesson.id}`}>
            进入本节
          </Link>
        </article>
      ))}
    </div>
  );
}
