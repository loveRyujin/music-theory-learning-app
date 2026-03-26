import React from "react";
import { render, screen } from "@testing-library/react";
import CoursePage from "./page";

describe("course page", () => {
  it("renders a lightweight route map with current and next framing", () => {
    render(<CoursePage />);

    expect(screen.getByRole("heading", { name: /课程主线/i })).toBeInTheDocument();
    expect(screen.getByText(/这条路径刻意做得很短/i)).toBeInTheDocument();
    expect(screen.getByText(/当前步骤/i)).toBeInTheDocument();
    expect(screen.getByText(/下一步/i)).toBeInTheDocument();
    expect(screen.getByText(/这是整条学习路径的起点/i)).toBeInTheDocument();
    expect(screen.getByText(/这一课把抽象的音名变成可以看见的位置/i)).toBeInTheDocument();
    expect(screen.getAllByRole("link", { name: /进入本节/i })).toHaveLength(5);
  });
});
