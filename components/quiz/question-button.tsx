"use client";

import { memo } from "react";
import { Flag } from "lucide-react";

interface QuestionButtonProps {
  number: number;
  isAnswered: boolean;
  isCurrent: boolean;
  isFlagged: boolean;
  onClick: () => void;
}

const QuestionButton = memo(function QuestionButton({
  number,
  isAnswered,
  isCurrent,
  isFlagged,
  onClick,
}: QuestionButtonProps) {
  const getStyles = () => {
    if (isCurrent && isFlagged) {
      return "bg-gradient-to-br from-purple-500 to-purple-600 text-white border-purple-600 shadow-lg shadow-purple-500/25 scale-105";
    }
    if (isCurrent) {
      return "bg-gradient-to-br from-primary to-primary/80 text-primary-foreground border-primary shadow-lg shadow-primary/25 scale-105";
    }
    if (isFlagged) {
      return "bg-gradient-to-br from-amber-500 to-orange-500 text-white border-amber-500 shadow-sm";
    }
    if (isAnswered) {
      return "bg-gradient-to-br from-emerald-500 to-emerald-600 text-white border-emerald-600 shadow-sm";
    }
    return "bg-background text-foreground border-input hover:border-primary hover:bg-primary/5";
  };

  return (
    <button
      onClick={onClick}
      className={`
        w-10 h-10 rounded-lg border-2 font-bold text-sm
        flex items-center justify-center
        transition-all duration-200 ease-out
        cursor-pointer select-none
        focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-1
        ${getStyles()}
      `}
    >
      {isFlagged && !isCurrent ? (
        <span className="flex items-center gap-0.5">
          <span>{number}</span>
          <Flag className="w-3 h-3" />
        </span>
      ) : (
        number
      )}
    </button>
  );
});

export default QuestionButton;
