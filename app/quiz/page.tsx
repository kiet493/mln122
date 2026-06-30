"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { CheckCircle, XCircle, RotateCcw, Trophy, ChevronRight, Loader2, BookOpen, Lightbulb, Clock, Flag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { getQuizQuestions } from "@/lib/quiz-firestore";
import type { QuizQuestion } from "@/types";
import QuestionNavigator from "@/components/quiz/question-navigator";

type QuizMode = "start" | "review" | "exam" | "result" | "practice";

interface QuizState {
  mode: QuizMode;
  questions: QuizQuestion[];
  currentIndex: number;
  answers: (number[] | null)[];
  showExplanation: boolean[];
  score: number;
  practiceAnswered: boolean[];
  timeLeft: number;
  examStarted: boolean;
  flaggedQuestions: Set<number>;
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
    practiceAnswered: [],
    timeLeft: 60 * 60,
    examStarted: false,
    flaggedQuestions: new Set(),
  });

  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    loadQuestions();
  }, []);

  useEffect(() => {
    if (state.mode === "exam" && state.examStarted && state.timeLeft > 0) {
      timerRef.current = setInterval(() => {
        setState((s) => {
          if (s.timeLeft <= 1) {
            clearInterval(timerRef.current!);
            return { ...s, mode: "result", timeLeft: 0 };
          }
          return { ...s, timeLeft: s.timeLeft - 1 };
        });
      }, 1000);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [state.mode, state.examStarted]);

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
    const shuffled = getRandomQuizzes(allQuestions);
    const questions = shuffled.slice(0, 50);
    if (questions.length === 0) return;

    setState({
      mode: "exam",
      questions,
      currentIndex: 0,
      answers: new Array(questions.length).fill(null),
      showExplanation: new Array(questions.length).fill(false),
      score: 0,
      practiceAnswered: new Array(questions.length).fill(false),
      timeLeft: 60 * 60,
      examStarted: true,
      flaggedQuestions: new Set(),
    });
  }

  function startPractice() {
    const shuffled = getRandomQuizzes(allQuestions);
    const questions = shuffled.slice(0, 20);
    if (questions.length === 0) return;

    setState({
      mode: "practice",
      questions,
      currentIndex: 0,
      answers: new Array(questions.length).fill(null),
      showExplanation: new Array(questions.length).fill(false),
      score: 0,
      practiceAnswered: new Array(questions.length).fill(false),
      timeLeft: 60 * 60,
      examStarted: false,
      flaggedQuestions: new Set(),
    });
  }

  function toggleAnswer(index: number) {
    const currentAnswers = state.answers[state.currentIndex];
    const question = state.questions[state.currentIndex];
    const isMulti = question.multiSelect || Array.isArray(question.correctIndex);
    const newAnswers = currentAnswers ? [...currentAnswers] : [] as number[];

    if (isMulti) {
      if (newAnswers.includes(index)) {
        newAnswers.splice(newAnswers.indexOf(index), 1);
      } else {
        newAnswers.push(index);
      }
    } else {
      newAnswers.length = 0;
      newAnswers.push(index);
    }

    setState((s) => {
      const answersCopy = [...s.answers];
      answersCopy[s.currentIndex] = newAnswers.length > 0 ? newAnswers : null;
      return { ...s, answers: answersCopy };
    });
  }

  function toggleFlag() {
    setState((s) => {
      const newFlagged = new Set(s.flaggedQuestions);
      if (newFlagged.has(s.currentIndex)) {
        newFlagged.delete(s.currentIndex);
      } else {
        newFlagged.add(s.currentIndex);
      }
      return { ...s, flaggedQuestions: newFlagged };
    });
  }

  function selectQuestion(index: number) {
    setState((s) => ({ ...s, currentIndex: index }));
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

  function selectPracticeAnswer(index: number) {
    const question = state.questions[state.currentIndex];
    const isMulti = question.multiSelect || Array.isArray(question.correctIndex);

    setState((s) => {
      const answersCopy = [...s.answers];
      const currentAnswers = answersCopy[s.currentIndex] || [];

      let newAnswers: number[];
      if (isMulti) {
        if (currentAnswers.includes(index)) {
          newAnswers = currentAnswers.filter((i) => i !== index);
        } else {
          newAnswers = [...currentAnswers, index];
        }
      } else {
        newAnswers = [index];
      }

      answersCopy[s.currentIndex] = newAnswers;

      const correctIndexes = Array.isArray(question.correctIndex)
        ? [...question.correctIndex].sort()
        : [question.correctIndex];
      const sortedUser = [...newAnswers].sort();
      const isCorrect =
        sortedUser.length === correctIndexes.length &&
        sortedUser.every((a, i) => a === correctIndexes[i]);

      const newShowExplanation = [...s.showExplanation];
      newShowExplanation[s.currentIndex] = true;

      const newPracticeAnswered = [...s.practiceAnswered];
      newPracticeAnswered[s.currentIndex] = true;

      return {
        ...s,
        answers: answersCopy,
        showExplanation: newShowExplanation,
        practiceAnswered: newPracticeAnswered,
        score: isCorrect ? s.score + 1 : s.score,
      };
    });
  }

  function submitExam() {
    setState((s) => {
      let correctCount = 0;
      s.questions.forEach((q, idx) => {
        const correctIndexes = Array.isArray(q.correctIndex)
          ? [...q.correctIndex].sort()
          : [q.correctIndex];
        const userAnswers = s.answers[idx];
        if (checkAnswer(userAnswers, correctIndexes)) {
          correctCount++;
        }
      });
      return { ...s, mode: "result", score: correctCount };
    });
  }

  function nextQuestion() {
    setState((s) => ({
      ...s,
      currentIndex: s.currentIndex + 1,
    }));
  }

  function resetQuiz() {
    if (timerRef.current) clearInterval(timerRef.current);
    setState((s) => ({
      ...s,
      mode: "start",
      questions: [],
      currentIndex: 0,
      answers: [],
      showExplanation: [],
      score: 0,
      practiceAnswered: [],
      timeLeft: 60 * 60,
      examStarted: false,
      flaggedQuestions: new Set(),
    }));
  }

  function formatTime(seconds: number) {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, "0")}`;
  }

  const { mode, questions, currentIndex, answers, showExplanation, score, practiceAnswered, timeLeft } = state;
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

        <div className="grid gap-4 md:grid-cols-3 max-w-3xl mx-auto">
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
                50 câu hỏi trong 60 phút, xáo ngẫu nhiên
              </p>
            </CardContent>
          </Card>

          <Card className="cursor-pointer hover:border-primary transition-colors" onClick={startPractice}>
            <CardHeader className="text-center">
              <Lightbulb className="h-10 w-10 mx-auto mb-2 text-amber-500" />
              <CardTitle>Luyện tập</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-sm text-muted-foreground">
                Học ngay với phản hồi tức thì cho từng câu trả lời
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

  // Exam mode - giống thi thật, không hiện đúng sai
  if (mode === "exam" && currentQuestion) {
    const selectedAnswers = answers[currentIndex];
    const isMulti = currentQuestion.multiSelect || Array.isArray(currentQuestion.correctIndex);
    const isLowTime = timeLeft <= 300;
    const answeredCount = answers.filter(a => a !== null).length;
    const isFlagged = state.flaggedQuestions.has(currentIndex);

    return (
      <div className="container py-10">
        <div className="flex gap-6">
          <div className="flex-1 max-w-3xl space-y-6">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Badge variant="outline">
                  Câu {currentIndex + 1} / {questions.length}
                </Badge>
                <div className="flex items-center gap-4">
                  <Button
                    variant={isFlagged ? "default" : "outline"}
                    size="sm"
                    onClick={toggleFlag}
                    className={isFlagged ? "bg-orange-500 hover:bg-orange-600" : ""}
                  >
                    <Flag className="h-4 w-4 mr-1" />
                    {isFlagged ? "Đã đánh dấu" : "Đánh dấu"}
                  </Button>
                  <span className={`text-sm font-medium flex items-center gap-1 ${isLowTime ? "text-red-500 animate-pulse" : "text-muted-foreground"}`}>
                    <Clock className="h-4 w-4" />
                    {formatTime(timeLeft)}
                  </span>
                </div>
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

                  return (
                    <button
                      key={i}
                      onClick={() => toggleAnswer(i)}
                      className={`w-full text-left p-4 rounded-lg border transition-all ${isSelected ? "border-primary bg-primary/5" : "border hover:bg-muted/50"}`}
                    >
                      <div className="flex items-start gap-3">
                        <div className={`w-6 h-6 flex items-center justify-center rounded-full text-sm shrink-0 font-medium ${
                          isMulti
                            ? `border-2 ${isSelected ? "bg-primary border-primary text-primary-foreground" : "border-muted-foreground bg-background"}`
                            : `font-medium ${isSelected ? "bg-primary text-primary-foreground" : "bg-muted"}`
                        }`}>
                          {isMulti ? (
                            isSelected && <CheckCircle className="h-4 w-4" />
                          ) : (
                            String.fromCharCode(65 + i)
                          )}
                        </div>
                        <span>{option}</span>
                      </div>
                    </button>
                  );
                })}
              </CardContent>
            </Card>

            <div className="flex justify-between items-center">
              <Button variant="outline" onClick={resetQuiz}>
                <RotateCcw className="h-4 w-4 mr-2" />
                Thoát
              </Button>
              <div className="flex gap-2">
                {currentIndex > 0 && (
                  <Button variant="outline" onClick={() => selectQuestion(currentIndex - 1)}>
                    <ChevronRight className="h-4 w-4 mr-2 rotate-180" />
                    Trước
                  </Button>
                )}
                {currentIndex < questions.length - 1 ? (
                  <Button onClick={() => selectQuestion(currentIndex + 1)}>
                    Tiếp
                    <ChevronRight className="h-4 w-4 ml-2" />
                  </Button>
                ) : (
                  <Button onClick={submitExam}>
                    Nộp bài
                  </Button>
                )}
              </div>
            </div>
          </div>

          <div className="hidden xl:block xl:w-[420px] shrink-0">
            <QuestionNavigator
              questions={questions}
              currentQuestion={currentIndex}
              answers={answers}
              flaggedQuestions={state.flaggedQuestions}
              onSelectQuestion={selectQuestion}
            />
          </div>
        </div>
      </div>
    );
  }

  // Practice mode - instant feedback
  if (mode === "practice" && currentQuestion) {
    const selectedAnswers = answers[currentIndex];
    const isAnswered = practiceAnswered[currentIndex];
    const correctIndexes = getCorrectIndexes(currentQuestion);
    const isCorrect = isAnswered && checkAnswer(selectedAnswers, correctIndexes);
    const isMulti = currentQuestion.multiSelect || Array.isArray(currentQuestion.correctIndex);

    return (
      <div className="container py-10 max-w-3xl space-y-6">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Badge variant="outline" className="bg-amber-50 dark:bg-amber-950/30 text-amber-700 dark:text-amber-400">
              Luyện tập - Câu {currentIndex + 1} / {questions.length}
            </Badge>
            <span className="text-sm text-muted-foreground">
              Điểm: {score}/{currentIndex + 1}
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

              let optionClass = "border hover:bg-muted/50 cursor-pointer";
              if (isAnswered) {
                if (isThisCorrect) {
                  optionClass = "border-green-500 bg-green-50 dark:bg-green-950/30 cursor-default";
                } else if (isSelected && !isThisCorrect) {
                  optionClass = "border-red-500 bg-red-50 dark:bg-red-950/30 cursor-default";
                }
              }

              return (
                <button
                  key={i}
                  onClick={() => !isAnswered && selectPracticeAnswer(i)}
                  disabled={isAnswered}
                  className={`w-full text-left p-4 rounded-lg border transition-all ${optionClass}`}
                >
                  <div className="flex items-start gap-3">
                    <div className={`w-6 h-6 flex items-center justify-center rounded-full text-sm shrink-0 font-medium ${
                      isMulti
                        ? isAnswered
                          ? isThisCorrect
                            ? "bg-green-500 text-white"
                            : isSelected
                              ? "bg-red-500 text-white"
                              : "border-2 border-muted-foreground"
                          : `border-2 ${isSelected ? "bg-primary border-primary" : "border-muted-foreground bg-background"}`
                        : isAnswered
                          ? isThisCorrect
                            ? "bg-green-500 text-white"
                            : isSelected
                              ? "bg-red-500 text-white"
                              : "bg-muted"
                          : `bg-muted ${isSelected ? "bg-primary text-primary-foreground" : ""}`
                    }`}>
                      {isMulti ? (
                        isSelected ? <CheckCircle className="h-4 w-4" /> : ""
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
                <p className="font-medium text-sm mb-1 flex items-center gap-2">
                  {isCorrect ? (
                    <>
                      <CheckCircle className="h-4 w-4 text-green-500" /> Chính xác! Rất tốt!
                    </>
                  ) : (
                    <>
                      <XCircle className="h-4 w-4 text-amber-500" /> Chưa đúng, đừng nản chí!
                    </>
                  )}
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
          {isAnswered && (
            currentIndex < questions.length - 1 ? (
              <Button onClick={nextQuestion}>
                Tiếp theo
                <ChevronRight className="h-4 w-4 ml-2" />
              </Button>
            ) : (
              <Button onClick={() => setState((s) => ({ ...s, mode: "result" }))}>
                Xem kết quả
              </Button>
            )
          )}
        </div>
      </div>
    );
  }

  // Result mode - hiện kết quả và đáp án chi tiết
  if (mode === "result") {
    const percentage = Math.round((score / questions.length) * 100);
    const passed = percentage >= 60;

    return (
      <div className="container py-10 max-w-3xl space-y-6">
        <Card>
          <CardHeader className="text-center">
            <div className="text-6xl mb-4">{passed ? "🎉" : "📚"}</div>
            <CardTitle className="text-2xl">
              {passed ? "Chúc mừng bạn!" : "Cần cố gắng hơn!"}
            </CardTitle>
            <CardDescription>Kết quả thi thử</CardDescription>
          </CardHeader>
          <CardContent className="text-center space-y-4">
            <div className="text-5xl font-bold text-primary">
              {percentage}%
            </div>
            <p className="text-muted-foreground">
              {score} / {questions.length} câu trả lời đúng
            </p>
            <div className="flex items-center justify-center gap-2 text-sm">
              <Clock className="h-4 w-4 text-muted-foreground" />
              <span className="text-muted-foreground">
                {state.examStarted ? `Thời gian: ${formatTime(60 * 60 - state.timeLeft)}` : "Không giới hạn thời gian"}
              </span>
            </div>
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
            <div className="flex gap-3 justify-center pt-4">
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

        <div className="space-y-4">
          <h2 className="text-xl font-bold">Đáp án chi tiết</h2>
          {questions.map((q, idx) => {
            const correctIndexes = getCorrectIndexes(q);
            const userAnswers = answers[idx];
            const isCorrect = checkAnswer(userAnswers, correctIndexes);
            const isMulti = q.multiSelect || Array.isArray(q.correctIndex);

            return (
              <Card key={q.id} className={isCorrect ? "border-green-200 dark:border-green-900" : "border-red-200 dark:border-red-900"}>
                <CardHeader className="pb-2">
                  <CardTitle className="text-base flex items-start gap-2">
                    <Badge variant={isCorrect ? "default" : "secondary"} className={`shrink-0 ${isCorrect ? "bg-green-500" : "bg-red-500"} text-white`}>
                      {isCorrect ? "✓" : "✗"}
                    </Badge>
                    <span className="flex-1">{q.question}</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {q.options.map((opt, i) => {
                    const isSelected = userAnswers?.includes(i) ?? false;
                    const isCorrectOpt = correctIndexes.includes(i);

                    return (
                      <div
                        key={i}
                        className={`flex items-start gap-3 p-2 rounded ${
                          isCorrectOpt
                            ? "bg-green-50 dark:bg-green-950/30 text-green-700 dark:text-green-400"
                            : isSelected && !isCorrectOpt
                            ? "bg-red-50 dark:bg-red-950/30 text-red-700 dark:text-red-400"
                            : "text-muted-foreground"
                        }`}
                      >
                        <span className="font-medium">{String.fromCharCode(65 + i)}.</span>
                        <span>{opt}</span>
                        {isCorrectOpt && <CheckCircle className="h-4 w-4 ml-auto shrink-0" />}
                        {isSelected && !isCorrectOpt && <XCircle className="h-4 w-4 ml-auto shrink-0" />}
                      </div>
                    );
                  })}
                  <div className="mt-3 p-3 rounded-lg bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800">
                    <p className="text-sm font-medium text-blue-700 dark:text-blue-400 mb-1">Giải thích:</p>
                    <p className="text-sm text-muted-foreground">{q.explanation}</p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    );
  }

  return null;
}
