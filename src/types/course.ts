export type LessonSection = {
  title: string;
  body: string;
  example: string;
};

export type Lesson = {
  id: string;
  stage: number;
  title: string;
  summary: string;
  opening: string;
  goal: string;
  example: string;
  teachingTips: string;
  pathRole: string;
  recap: string;
  sections: LessonSection[];
};

export type LessonProgress = {
  currentLessonId: string;
  completedLessonIds: string[];
};
