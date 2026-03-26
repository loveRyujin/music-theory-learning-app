import React from "react";
import type { Lesson } from "@/types/course";
import { getLessonById, getNextLessonId } from "@/lib/course";
import { LessonOpening } from "./lesson-opening";
import { LessonCompleteButton } from "./lesson-complete-button";
import { TeachingTip } from "./teaching-tip";

type LessonLayoutProps = {
  lesson: Lesson;
};

export function LessonLayout({ lesson }: LessonLayoutProps) {
  const nextLessonId = getNextLessonId(lesson.id);
  const nextLesson = nextLessonId ? getLessonById(nextLessonId) : undefined;

  return (
    <div className="lesson-grid">
      <div className="lesson-stack">
        <section className="panel lesson-card">
          <div className="lesson-meta">
            <span className="eyebrow">lesson {lesson.stage}</span>
            <h1 className="page-title">{lesson.title}</h1>
            <p className="page-intro">{lesson.summary}</p>
          </div>

          <LessonOpening lesson={lesson} />
        </section>

        {lesson.sections.map((section) => (
          <section key={section.title} className="lesson-section">
            <h3>{section.title}</h3>
            <p className="muted lesson-section-body">{section.body}</p>
            <div className="lesson-section-example">
              <span className="note-label">举个例子</span>
              <p>{section.example}</p>
            </div>
          </section>
        ))}

        <TeachingTip tip={lesson.teachingTips} />

        <section className="lesson-recap">
          <span className="note-label">本节回顾</span>
          <p className="lesson-recap-copy">{lesson.recap}</p>
          <p className="lesson-next-step">
            下一节我们会进入 <strong>{nextLesson?.title ?? "下一课"}</strong>，把这节课的命名方法继续往前接。
          </p>
        </section>
      </div>

      <aside className="lesson-aside">
        <section className="panel summary-card">
          <span className="note-label">reading room</span>
          <h3>继续学习</h3>
          <p className="muted">先看开场和例子，再听老师提示，最后回到课程主线继续下一章。</p>
          <div className="lesson-aside-note">
            <strong>学习顺序</strong>
            <p className="muted">先抓住这一节要学会什么，再用例子把它对上号。</p>
          </div>
          <LessonCompleteButton lessonId={lesson.id} />
        </section>
      </aside>
    </div>
  );
}
