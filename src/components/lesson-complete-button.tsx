"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { markLessonComplete } from "@/lib/progress";

type LessonCompleteButtonProps = {
  lessonId: string;
};

export function LessonCompleteButton({ lessonId }: LessonCompleteButtonProps) {
  const router = useRouter();

  return (
    <button
      className="primary-button"
      onClick={() => {
        markLessonComplete(lessonId);
        router.push("/course");
        router.refresh();
      }}
      type="button"
    >
      完成本节
    </button>
  );
}
