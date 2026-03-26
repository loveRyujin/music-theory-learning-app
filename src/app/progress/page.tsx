import React from "react";
import { ProgressSummary } from "@/components/progress-summary";

export default function ProgressPage() {
  return (
    <main className="panel summary-card">
      <span className="eyebrow">learning progress</span>
      <h1 className="page-title">进度一览</h1>
      <p className="page-intro">这里不会堆复杂图表，只会告诉你现在学到哪里，以及接下来该去哪里。</p>
      <p className="course-note muted">它更像讲义页脚上的批注，而不是一块控制台仪表盘。</p>
      <ProgressSummary />
    </main>
  );
}
