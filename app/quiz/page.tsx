"use client";

import { useState, useEffect } from "react";
import { CheckCircle, XCircle, RotateCcw, Trophy, ChevronRight, Loader2, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { getQuizQuestions } from "@/lib/quiz-firestore";
import type { QuizQuestion } from "@/types";

type QuizMode = "start" | "review" | "exam" | "result";

interface QuizState {
  mode: QuizMode;
  questions: QuizQuestion[];
  currentIndex: number;
  answers: (number[] | null)[];
  showExplanation: boolean[];
  score: number;
}

export default function QuizPage() {
  const [allQuestions, setAllQuestions] = useState<QuizQuestion[]>([]);
  const [loading, setLoading] = useState(true);
  const [state, setState] = useState<QuizState>({
    mode: "start",
    questions: [],
    currentIndex: 0,
    answers: [],
    showExplanation: [],
    score: 0,
  });

  useEffect(() => {
    loadQuestions();
  }, []);

  async function loadQuestions() {
    try {
      const data = await getQuizQuestions();
      setAllQuestions(data);
    } catch (err) {
      console.error("Failed to load questions:", err);
    } finally {
      setLoading(false);
    }
  }

  function getRandomQuizzes(questions: QuizQuestion[]): QuizQuestion[] {
    return [...questions].sort(() => Math.random() - 0.5);
  }

  function startQuiz() {
    const questions = getRandomQuizzes(allQuestions);
    if (questions.length === 0) return;

    setState({
      mode: "exam",
      questions,
      currentIndex: 0,
      answers: new Array(questions.length).fill(null),
      showExplanation: new Array(questions.length).fill(false),
      score: 0,
    });
  }

  function toggleAnswer(index: number) {
    const currentAnswers = state.answers[state.currentIndex];
    if (currentAnswers !== null) return;

    const question = state.questions[state.currentIndex];
    const newAnswers = currentAnswers ? [...currentAnswers] : [] as number[];

    if (newAnswers.includes(index)) {
      newAnswers.splice(newAnswers.indexOf(index), 1);
    } else {
      newAnswers.push(index);
    }

    setState((s) => {
      const answersCopy = [...s.answers];
      answersCopy[s.currentIndex] = newAnswers.length > 0 ? newAnswers : null;
      return { ...s, answers: answersCopy };
    });
  }

  function submitAnswer() {
    const currentAnswers = state.answers[state.currentIndex];
    if (!currentAnswers || currentAnswers.length === 0) return;

    setState((s) => {
      const question = s.questions[s.currentIndex];
      const correctIndexes = Array.isArray(question.correctIndex)
        ? question.correctIndex.sort()
        : [question.correctIndex];

      const userAnswers = [...currentAnswers].sort();
      const isCorrect =
        userAnswers.length === correctIndexes.length &&
        userAnswers.every((a, i) => a === correctIndexes[i]);

      const newShowExplanation = [...s.showExplanation];
      newShowExplanation[s.currentIndex] = true;

      return {
        ...s,
        showExplanation: newShowExplanation,
        score: isCorrect ? s.score + 1 : s.score,
      };
    });
  }

  function nextQuestion() {
    setState((s) => ({
      ...s,
      currentIndex: s.currentIndex + 1,
    }));
  }

  function resetQuiz() {
    setState((s) => ({
      ...s,
      mode: "start",
      questions: [],
      currentIndex: 0,
      answers: [],
      showExplanation: [],
      score: 0,
    }));
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  const { mode, questions, currentIndex, answers, showExplanation, score } = state;
  const currentQuestion = questions[currentIndex];
  const progress = questions.length > 0 ? ((currentIndex + 1) / questions.length) * 100 : 0;

  function getCorrectIndexes(question: QuizQuestion): number[] {
    return Array.isArray(question.correctIndex)
      ? question.correctIndex.sort()
      : [question.correctIndex];
  }

  function checkAnswer(currentAnswers: number[] | null, correctIndexes: number[]): boolean {
    if (!currentAnswers) return false;
    const sortedAnswers = [...currentAnswers].sort();
    return (
      sortedAnswers.length === correctIndexes.length &&
      sortedAnswers.every((a, i) => a === correctIndexes[i])
    );
  }

  // Start mode
  if (mode === "start") {
    return (
      <div className="container py-10 space-y-8">
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold">Quiz & Thi thử</h1>
          <p className="text-muted-foreground">
            {allQuestions.length} câu hỏi trắc nghiệm để ôn tập
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 max-w-2xl mx-auto">
          <Card className="cursor-pointer hover:border-primary transition-colors" onClick={() => setState((s) => ({ ...s, mode: "review" }))}>
            <CardHeader className="text-center">
              <BookOpen className="h-10 w-10 mx-auto mb-2 text-primary" />
              <CardTitle>Ôn tập</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-sm text-muted-foreground">
                Xem tất cả {allQuestions.length} câu hỏi với đáp án để ôn bài
              </p>
            </CardContent>
          </Card>

          <Card className="cursor-pointer hover:border-primary transition-colors" onClick={startQuiz}>
            <CardHeader className="text-center">
              <Trophy className="h-10 w-10 mx-auto mb-2 text-primary" />
              <CardTitle>Làm bài thi</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-sm text-muted-foreground">
                Thi thử với {allQuestions.length} câu hỏi, xáo ngẫu nhiên
              </p>
            </CardContent>
          </Card>
        </div>

        {allQuestions.length === 0 && (
          <p className="text-center text-muted-foreground pt-4">
            Chưa có câu hỏi nào. Admin cần thêm câu hỏi trước.
          </p>
        )}
      </div>
    );
  }

  // Review mode - xem tất cả câu hỏi với đáp án
  if (mode === "review") {
    return (
      <div className="container py-10 max-w-3xl space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">Ôn tập - Tất cả câu hỏi</h1>
          <Button variant="outline" onClick={resetQuiz}>
            Quay lại
          </Button>
        </div>

        <div className="space-y-4">
          {allQuestions.map((q, idx) => {
            const correctSet = new Set(getCorrectIndexes(q));
            return (
            <Card key={q.id}>
              <CardHeader>
                <CardTitle className="text-base flex items-start gap-2 flex-wrap">
                  <Badge variant="outline" className="shrink-0">{idx + 1}</Badge>
                  {q.question}
                  {q.multiSelect && (
                    <Badge variant="secondary" className="text-xs">Chọn nhiều</Badge>
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {q.options.map((opt, i) => (
                  <div
                    key={i}
                    className={`flex items-start gap-3 p-3 rounded-lg ${
                      correctSet.has(i)
                        ? "bg-green-50 dark:bg-green-950/30 border border-green-200"
                        : "bg-muted/50"
                    }`}
                  >
                    <span className="font-medium w-6 h-6 flex items-center justify-center rounded-full bg-background text-sm shrink-0">
                      {String.fromCharCode(65 + i)}
                    </span>
                    <span className={correctSet.has(i) ? "font-medium text-green-700 dark:text-green-400" : ""}>
                      {opt}
                    </span>
                    {correctSet.has(i) && <CheckCircle className="h-5 w-5 text-green-500 ml-auto shrink-0" />}
                  </div>
                ))}
                <div className="mt-3 p-3 rounded-lg bg-blue-50 dark:bg-blue-950/30 border border-blue-200">
                  <p className="text-sm font-medium text-blue-700 dark:text-blue-400 mb-1">Giải thích:</p>
                  <p className="text-sm text-muted-foreground">{q.explanation}</p>
                </div>
              </CardContent>
            </Card>
            );
          })}
        </div>

        <div className="text-center pt-4">
          <Button onClick={startQuiz} size="lg">
            <Trophy className="h-4 w-4 mr-2" />
            Bắt đầu thi thử
          </Button>
        </div>
      </div>
    );
  }

  // Exam mode
  if (mode === "exam" && currentQuestion) {
    const selectedAnswers = answers[currentIndex];
    const isAnswered = selectedAnswers !== null && showExplanation[currentIndex];
    const correctIndexes = getCorrectIndexes(currentQuestion);
    const isCorrect = isAnswered && checkAnswer(selectedAnswers, correctIndexes);
    const isMulti = currentQuestion.multiSelect || Array.isArray(currentQuestion.correctIndex);

    return (
      <div className="container py-10 max-w-3xl space-y-6">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Badge variant="outline">
              Câu {currentIndex + 1} / {questions.length}
            </Badge>
            <span className="text-sm text-muted-foreground">
              Điểm: {score}/{currentIndex + (isAnswered ? 1 : 0)}
            </span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2 flex-wrap">
              {currentQuestion.question}
              {isMulti && <Badge variant="secondary" className="text-xs">Chọn nhiều</Badge>}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {currentQuestion.options.map((option, i) => {
              const isSelected = selectedAnswers?.includes(i) ?? false;
              const isThisCorrect = correctIndexes.includes(i);

              let optionClass = "border hover:bg-muted/50";
              if (isAnswered) {
                if (isThisCorrect) {
                  optionClass = "border-green-500 bg-green-50 dark:bg-green-950/30";
                } else if (isSelected && !isThisCorrect) {
                  optionClass = "border-red-500 bg-red-50 dark:bg-red-950/30";
                }
              }

              return (
                <button
                  key={i}
                  onClick={() => !isAnswered && toggleAnswer(i)}
                  disabled={isAnswered}
                  className={`w-full text-left p-4 rounded-lg border transition-all ${optionClass} ${!isAnswered ? "cursor-pointer" : "cursor-default"}`}
                >
                  <div className="flex items-start gap-3">
                    <div className={`w-6 h-6 flex items-center justify-center rounded-full text-sm shrink-0 ${
                      isMulti
                        ? `border-2 ${isSelected ? "bg-primary border-primary" : "border-muted-foreground bg-background"}`
                        : `font-medium bg-muted ${isSelected ? "bg-primary text-primary-foreground" : ""}`
                    }`}>
                      {isMulti ? (
                        isSelected && <CheckCircle className="h-4 w-4 text-primary-foreground" />
                      ) : (
                        String.fromCharCode(65 + i)
                      )}
                    </div>
                    <span>{option}</span>
                    {isAnswered && isThisCorrect && (
                      <CheckCircle className="h-5 w-5 text-green-500 ml-auto shrink-0" />
                    )}
                    {isAnswered && isSelected && !isThisCorrect && (
                      <XCircle className="h-5 w-5 text-red-500 ml-auto shrink-0" />
                    )}
                  </div>
                </button>
              );
            })}

            {isAnswered && (
              <div className={`mt-4 p-4 rounded-lg ${isCorrect ? "bg-green-50 dark:bg-green-950/30 border-green-200" : "bg-amber-50 dark:bg-amber-950/30 border-amber-200"} border`}>
                <p className="font-medium text-sm mb-1">
                  {isCorrect ? "Chính xác!" : "Không chính xác"}
                </p>
                {!isCorrect && (
                  <p className="text-sm text-muted-foreground mb-2">
                    Đáp án đúng: {correctIndexes.map((i) => String.fromCharCode(65 + i)).join(", ")}
                  </p>
                )}
                <p className="text-sm text-muted-foreground">{currentQuestion.explanation}</p>
              </div>
            )}
          </CardContent>
        </Card>

        <div className="flex justify-between">
          <Button variant="outline" onClick={resetQuiz}>
            <RotateCcw className="h-4 w-4 mr-2" />
            Thoát
          </Button>
          {!isAnswered ? (
            <Button onClick={submitAnswer} disabled={!selectedAnswers || selectedAnswers.length === 0}>
              Nộp câu trả lời
            </Button>
          ) : currentIndex < questions.length - 1 ? (
            <Button onClick={nextQuestion}>
              Tiếp theo
              <ChevronRight className="h-4 w-4 ml-2" />
            </Button>
          ) : (
            <Button onClick={() => setState((s) => ({ ...s, mode: "result" }))}>
              Xem kết quả
            </Button>
          )}
        </div>
      </div>
    );
  }

  // Result mode
  if (mode === "result") {
    const percentage = Math.round((score / questions.length) * 100);
    const passed = percentage >= 60;

    return (
      <div className="container py-10 max-w-2xl space-y-6">
        <Card>
          <CardHeader className="text-center">
            <div className="text-6xl mb-4">{passed ? "🎉" : "📚"}</div>
            <CardTitle className="text-2xl">
              {passed ? "Chúc mừng bạn!" : "Cần cố gắng hơn!"}
            </CardTitle>
            <CardDescription>Kết quả thi thử</CardDescription>
          </CardHeader>
          <CardContent className="text-center space-y-6">
            <div className="text-5xl font-bold text-primary">
              {percentage}%
            </div>
            <p className="text-muted-foreground">
              {score} / {questions.length} câu trả lời đúng
            </p>
            <Progress value={percentage} className="h-3" />
            <p className="text-sm text-muted-foreground">
              {percentage >= 90
                ? "Xuất sắc! Bạn nắm vững kiến thức rồi!"
                : percentage >= 70
                  ? "Tốt lắm! Cần ôn tập thêm một chút."
                  : percentage >= 50
                    ? "Khá ổn! Hãy ôn lại các chương đã học."
                    : "Cần học thêm nhiều hơn. Đừng nản chí!"}
            </p>
            <div className="flex gap-3 justify-center">
              <Button variant="outline" onClick={resetQuiz}>
                Quay lại
              </Button>
              <Button onClick={startQuiz}>
                <RotateCcw className="h-4 w-4 mr-2" />
                Thi lại
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return null;
}
