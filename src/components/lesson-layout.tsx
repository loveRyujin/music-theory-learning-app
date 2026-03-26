import React from "react";
import type { Lesson } from "@/types/course";
import { LessonCompleteButton } from "./lesson-complete-button";

type LessonLayoutProps = {
  lesson: Lesson;
};

export function LessonLayout({ lesson }: LessonLayoutProps) {
  return (
    <div className="lesson-grid">
      <div className="lesson-stack">
        <section className="panel lesson-card">
          <div className="lesson-meta">
            <span className="eyebrow">lesson {lesson.stage}</span>
            <h1 className="page-title">{lesson.title}</h1>
            <p className="page-intro">{lesson.summary}</p>
          </div>

          <div className="lesson-example">
            <strong>一句话学习目标</strong>
            <p>{lesson.goal}</p>
          </div>
        </section>

        {lesson.sections.map((section) => (
          <section key={section.title} className="lesson-section">
            <h3>{section.title}</h3>
            <p className="muted">{section.body}</p>
          </section>
        ))}

        <section className="lesson-example">
          <strong>简单例子</strong>
          <p>{lesson.example}</p>
        </section>

        <section className="lesson-recap">
          <strong>本节总结</strong>
          <p>{lesson.recap}</p>
        </section>
      </div>

      <aside className="lesson-aside">
        <section className="panel summary-card">
          <h3>继续学习</h3>
          <p className="muted">内容读完之后，点击完成本节，回到课程主线继续下一章。</p>
          <LessonCompleteButton lessonId={lesson.id} />
        </section>
      </aside>
    </div>
  );
}
