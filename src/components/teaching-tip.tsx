import React from "react";

type TeachingTipProps = {
  tip: string;
};

export function TeachingTip({ tip }: TeachingTipProps) {
  return (
    <aside className="teaching-tip">
      <span className="note-label">老师提示</span>
      <p>{tip}</p>
    </aside>
  );
}
