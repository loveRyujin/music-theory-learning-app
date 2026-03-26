import React from "react";
import { CourseProgressNote } from "@/components/course-progress-note";
import { CourseTimeline } from "@/components/course-timeline";

export default function CoursePage() {
  return (
    <main className="panel timeline-card">
      <span className="eyebrow">course overview</span>
      <h1 className="page-title">课程主线</h1>
      <p className="page-intro">
        从认识声音的名字开始，逐步理解键盘上的高低、节奏里的时间、音阶中的组织方式，以及和弦如何让音乐变得立体。
      </p>
      <p className="course-note muted">
        这条路径刻意做得很短，像一份讲义目录。它不催你冲刺，只负责把顺序讲清楚。
      </p>
      <CourseProgressNote />
      <CourseTimeline />
    </main>
  );
}
