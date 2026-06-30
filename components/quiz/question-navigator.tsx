"use client";

import { memo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ClipboardList, CheckCircle2 } from "lucide-react";
import QuestionButton from "./question-button";
import QuestionLegend from "./question-legend";

interface QuestionNavigatorProps {
  questions: { id: string }[];
  currentQuestion: number;
  answers: (number[] | null)[];
  flaggedQuestions: Set<number>;
  onSelectQuestion: (index: number) => void;
}

const QuestionNavigator = memo(function QuestionNavigator({
  questions,
  currentQuestion,
  answers,
  flaggedQuestions,
  onSelectQuestion,
}: QuestionNavigatorProps) {
  const answeredCount = answers.filter(a => a !== null).length;
  const progress = Math.round((answeredCount / questions.length) * 100);

  return (
    <Card className="border-2 shadow-sm">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-2 text-lg font-semibold">
          <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center">
            <ClipboardList className="h-5 w-5 text-primary" />
          </div>
          Điều hướng câu hỏi
        </CardTitle>
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">
            {answeredCount}/{questions.length} đã trả lời
          </span>
          <span className="font-medium text-primary">{progress}%</span>
        </div>
        <div className="h-1.5 rounded-full bg-muted overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-primary to-accent transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-7 gap-2">
          {questions.map((_, index) => (
            <QuestionButton
              key={index}
              number={index + 1}
              isAnswered={answers[index] !== null}
              isCurrent={currentQuestion === index}
              isFlagged={flaggedQuestions.has(index)}
              onClick={() => onSelectQuestion(index)}
            />
          ))}
        </div>
        <QuestionLegend />
      </CardContent>
    </Card>
  );
});

export default QuestionNavigator;
