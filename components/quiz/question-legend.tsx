"use client";

import { memo } from "react";

const QuestionLegend = memo(function QuestionLegend() {
  return (
    <div className="flex flex-wrap gap-x-4 gap-y-2 pt-4 border-t mt-4">
      <div className="flex items-center gap-2 text-xs text-muted-foreground">
        <div className="w-4 h-4 rounded border-2 border-input bg-background" />
        <span>Chưa trả lời</span>
      </div>
      <div className="flex items-center gap-2 text-xs text-muted-foreground">
        <div className="w-4 h-4 rounded bg-gradient-to-br from-emerald-500 to-emerald-600 border border-emerald-600" />
        <span>Đã trả lời</span>
      </div>
      <div className="flex items-center gap-2 text-xs text-muted-foreground">
        <div className="w-4 h-4 rounded bg-gradient-to-br from-primary to-primary/80 border border-primary" />
        <span>Hiện tại</span>
      </div>
      <div className="flex items-center gap-2 text-xs text-muted-foreground">
        <div className="w-4 h-4 rounded bg-gradient-to-br from-amber-500 to-orange-500 border border-amber-500" />
        <span>Đánh dấu</span>
      </div>
      <div className="flex items-center gap-2 text-xs text-muted-foreground">
        <div className="w-4 h-4 rounded bg-gradient-to-br from-purple-500 to-purple-600 border border-purple-600" />
        <span>Hiện tại + Đánh dấu</span>
      </div>
    </div>
  );
});

export default QuestionLegend;
