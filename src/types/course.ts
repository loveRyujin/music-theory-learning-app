export type LessonSection = {
  title: string;
  body: string;
};

export type Lesson = {
  id: string;
  stage: number;
  title: string;
  summary: string;
  goal: string;
  example: string;
  recap: string;
  sections: LessonSection[];
};

export type LessonProgress = {
  currentLessonId: string;
  completedLessonIds: string[];
};
