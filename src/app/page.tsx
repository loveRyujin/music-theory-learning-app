import React from "react";
import Link from "next/link";
import { Hero } from "@/components/hero";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <section className="section-grid">
        <article className="panel feature-card editorial-card">
          <span className="note-label">课程主线</span>
          <h2>一条能走完的学习路径</h2>
          <p className="page-intro">
            第一版只做课程主线，从音名开始，到和弦入门结束。你不会被工具页、题库页或复杂功能打断，而是沿着一条很明确的学习路往前走。
          </p>
          <Link className="secondary-button" href="/course">
            查看课程结构
          </Link>
        </article>

        <article className="panel feature-card pin-card">
          <span className="note-label">教室提示</span>
          <h2>先把概念听懂，再慢慢练</h2>
          <p className="page-intro">
            每节课都用统一结构呈现：学习目标、核心概念、图景化解释、简单例子和本节总结，帮助零基础用户把抽象词汇变成可理解的画面。
          </p>
          <p className="muted">
            你可以把它想成老师整理好的每周讲义，而不是一个不断催你闯关的系统。
          </p>
        </article>
      </section>
    </main>
  );
}
