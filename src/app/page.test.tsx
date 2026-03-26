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
    expect(screen.getByText(/像在一间温暖的音乐教室里/)).toBeInTheDocument();
    expect(screen.getByText(/课堂笔记/)).toBeInTheDocument();
  });

  it("shows the five lesson stages and progress status", () => {
    render(<CoursePage />);

    expect(screen.getByText(/声音与音名/)).toBeInTheDocument();
    expect(screen.getByText(/和弦入门/)).toBeInTheDocument();
    expect(screen.getByText(/学习中/)).toBeInTheDocument();
  });

  it("renders lesson sections and completion action", () => {
    render(<LessonPage params={{ lessonId: "sound-and-note-names" }} />);

    expect(screen.getByText(/一句话学习目标/)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /完成本节/ })).toBeInTheDocument();
  });

  it("shows completed count and next recommended lesson", () => {
    render(<ProgressPage />);

    expect(screen.getByText(/已完成章节/)).toBeInTheDocument();
    expect(screen.getByText(/下一节推荐/)).toBeInTheDocument();
  });
});
