import React from "react";
import { render, screen } from "@testing-library/react";
import CoursePage from "./course/page";
import LessonPage from "./lesson/[lessonId]/page";
import HomePage from "./page";
import ProgressPage from "./progress/page";

describe("page flows", () => {
  it("renders the main learning call to action", () => {
    render(<HomePage />);

    expect(screen.getByRole("heading", { name: /从零开始理解音乐/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /开始学习/i })).toHaveAttribute("href", "/course");
    expect(screen.getByRole("link", { name: /查看进度/i })).toHaveAttribute("href", "/progress");
    expect(screen.getByText(/像在一间温暖的音乐教室里/)).toBeInTheDocument();
    expect(screen.getByText(/课堂笔记/)).toBeInTheDocument();
    expect(screen.getByText(/今天从声音与音名开始/)).toBeInTheDocument();
  });

  it("shows the five lesson stages and progress status", () => {
    render(<CoursePage />);

    expect(screen.getByRole("heading", { name: /课程主线/i })).toBeInTheDocument();
    expect(screen.getByText(/从认识声音的名字开始/)).toBeInTheDocument();
    expect(screen.getByText(/声音与音名/)).toBeInTheDocument();
    expect(screen.getByText(/和弦入门/)).toBeInTheDocument();
    const entryLinks = screen.getAllByRole("link", { name: /进入本节/ });
    expect(entryLinks).toHaveLength(5);
    expect(entryLinks[0]).toHaveAttribute("href", "/lesson/sound-and-note-names");
  });

  it("renders lesson sections and completion action", () => {
    render(<LessonPage params={{ lessonId: "sound-and-note-names" }} />);

    expect(screen.getByRole("heading", { name: /声音与音名/i })).toBeInTheDocument();
    expect(screen.getByText(/一句话学习目标/)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /完成本节/ })).toBeInTheDocument();
    expect(screen.getByText(/音名与唱名/)).toBeInTheDocument();
  });

  it("shows the fallback lesson state when a lesson id is missing", () => {
    render(<LessonPage params={{ lessonId: "missing-lesson" }} />);

    expect(screen.getByRole("heading", { name: /这节内容暂时不可用/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /返回课程/i })).toHaveAttribute("href", "/course");
  });

  it("shows completed count and next recommended lesson", () => {
    render(<ProgressPage />);

    expect(screen.getByRole("heading", { name: /进度一览/i })).toBeInTheDocument();
    expect(screen.getByText(/当前正在学/)).toBeInTheDocument();
    expect(screen.getByText(/已完成章节/)).toBeInTheDocument();
    expect(screen.getByText(/下一节推荐/)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /继续当前课程/i })).toHaveAttribute("href", "/lesson/sound-and-note-names");
  });
});
