import React from "react";
import { render, screen } from "@testing-library/react";
import LessonPage from "./page";

describe("lesson page", () => {
  it("renders the guided handout flow for a lesson", () => {
    render(<LessonPage params={{ lessonId: "sound-and-note-names" }} />);

    expect(screen.getByRole("heading", { name: /声音与音名/i })).toBeInTheDocument();
    expect(screen.getByText(/老师先带你看/)).toBeInTheDocument();
    expect(screen.getByText(/今天先从最基础的开始/)).toBeInTheDocument();
    expect(screen.getByText(/这一节先记住/)).toBeInTheDocument();
    expect(screen.getByText(/分清音名和唱名/)).toBeInTheDocument();
    expect(screen.getAllByText(/^举个例子$/)).toHaveLength(2);
    expect(screen.getByText(/你可以先指着一个音说/)).toBeInTheDocument();
    expect(screen.getByText(/看到 C、D、E 时，我们读音名/)).toBeInTheDocument();
    expect(screen.getByText(/^老师提示$/)).toBeInTheDocument();
    expect(screen.getByText(/先让学生跟着读一遍/)).toBeInTheDocument();
    expect(screen.getByText(/本节回顾/)).toBeInTheDocument();
    expect(screen.getByText(/先学会给声音命名/)).toBeInTheDocument();
    expect(screen.getByText(/下一节/)).toBeInTheDocument();
    expect(screen.getByText(/键盘与音高/)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /完成本节/ })).toBeInTheDocument();
  });

  it("shows the fallback lesson state when a lesson id is missing", () => {
    render(<LessonPage params={{ lessonId: "missing-lesson" }} />);

    expect(screen.getByRole("heading", { name: /这节内容暂时不可用/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /返回课程/i })).toHaveAttribute("href", "/course");
  });
});
