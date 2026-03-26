import React from "react";
import Link from "next/link";

export function Hero() {
  return (
    <section className="panel hero">
      <div className="hero-copy">
        <div className="eyebrow">music room notes</div>
        <h1>从零开始理解音乐</h1>
        <p>
          像在一间温暖的音乐教室里，从老师整理好的讲义第一页开始。先认识声音的名字，再慢慢理解节奏、音阶、调和和弦，让抽象概念一点点落到耳朵和眼睛里。
        </p>
        <div className="cta-row">
          <Link className="primary-button" href="/course">
            开始学习
          </Link>
          <Link className="secondary-button" href="/progress">
            查看进度
          </Link>
        </div>
        <div className="hero-note">
          <span className="note-label">课堂节奏</span>
          <p className="muted">
            每一页都按讲义、例子和回顾来展开，先听懂，再记住，再去练。
          </p>
        </div>
      </div>

      <div className="hero-board">
        <article className="panel note-sheet">
          <div className="note-sheet-rule" aria-hidden="true" />
          <span className="note-label">课堂笔记</span>
          <h2>今天从声音与音名开始</h2>
          <p className="muted">
            不急着做题，不急着背术语。先把“一个声音为什么有名字”这件事讲明白，让你能稳稳地继续下一节。
          </p>
          <div className="lesson-chip-row">
            <span className="lesson-chip">音名</span>
            <span className="lesson-chip">键盘</span>
            <span className="lesson-chip">节奏</span>
            <span className="lesson-chip">音阶</span>
            <span className="lesson-chip">和弦</span>
          </div>
        </article>

        <aside className="desk-card">
          <span className="note-label">教室一角</span>
          <p>
            页面会更像讲义、便签和课程封面，而不是一张发光的营销图。
          </p>
          <div className="desk-swatches" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
        </aside>
      </div>
    </section>
  );
}
