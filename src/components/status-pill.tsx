import React from "react";

type StatusPillProps = {
  status: "未开始" | "学习中" | "已完成";
};

export function StatusPill({ status }: StatusPillProps) {
  return (
    <span className="status-pill" data-status={status}>
      {status}
    </span>
  );
}
