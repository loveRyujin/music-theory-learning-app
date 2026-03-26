import React from "react";
import Link from "next/link";
import { LessonLayout } from "@/components/lesson-layout";
import { getLessonById } from "@/lib/course";

type LessonPageProps = {
  params: {
    lessonId: string;
  };
};

export default function LessonPage({ params }: LessonPageProps) {
  const lesson = getLessonById(params.lessonId);

  if (!lesson) {
    return (
      <main className="panel empty-state">
        <h1>这节内容暂时不可用</h1>
        <p className="page-intro">请回到课程页重新选择章节。</p>
        <Link className="primary-button" href="/course">
          返回课程
        </Link>
      </main>
    );
  }

  return (
    <main>
      <LessonLayout lesson={lesson} />
    </main>
  );
}
