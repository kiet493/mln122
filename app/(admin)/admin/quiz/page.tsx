"use client";

import { useState, useEffect } from "react";
import { Plus, Trash2, Edit2, Check, X, Loader2, Search, GripVertical } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { toast } from "@/components/common/toast";
import {
  getQuizQuestions,
  addQuizQuestion,
  updateQuizQuestion,
  deleteQuizQuestion,
} from "@/lib/quiz-firestore";
import type { QuizQuestion } from "@/types";

export default function AdminQuizPage() {
  const [quizzes, setQuizzes] = useState<QuizQuestion[]>([]);
  const [loadingQuizzes, setLoadingQuizzes] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  // Form state
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [optionCount, setOptionCount] = useState(4);
  const [multiSelect, setMultiSelect] = useState(false);
  const [formData, setFormData] = useState({
    question: "",
    options: ["", "", "", ""],
    correctIndex: 0 as number | number[],
    explanation: "",
  });

  useEffect(() => {
    loadQuizzes();
  }, []);

  async function loadQuizzes() {
    try {
      const data = await getQuizQuestions();
      setQuizzes(data);
    } catch (err) {
      toast({ title: "Lỗi khi tải câu hỏi", variant: "destructive" });
      console.error(err);
    } finally {
      setLoadingQuizzes(false);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const filledOptions = formData.options.slice(0, optionCount).filter((o) => o.trim());
    if (!formData.question || filledOptions.length < optionCount) {
      toast({ title: "Vui lòng điền đầy đủ thông tin", variant: "destructive" });
      return;
    }

    const correctIndexes = multiSelect
      ? (formData.correctIndex as number[]).sort((a, b) => a - b)
      : formData.correctIndex;

    const dataToSave = {
      question: formData.question,
      options: filledOptions,
      correctIndex: correctIndexes,
      explanation: formData.explanation,
      multiSelect,
    };

    try {
      if (editingId) {
        await updateQuizQuestion(editingId, dataToSave);
        toast({ title: "Đã cập nhật câu hỏi" });
      } else {
        await addQuizQuestion(dataToSave);
        toast({ title: "Đã thêm câu hỏi mới" });
      }
      resetForm();
      loadQuizzes();
    } catch (err) {
      toast({ title: "Lỗi khi lưu câu hỏi", variant: "destructive" });
      console.error(err);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Bạn có chắc muốn xoá câu hỏi nà?")) return;
    try {
      await deleteQuizQuestion(id);
      toast({ title: "Đã xoá câu hỏi" });
      loadQuizzes();
    } catch (err) {
      toast({ title: "Lỗi khi xoá câu hỏi", variant: "destructive" });
      console.error(err);
    }
  }

  function handleEdit(quiz: QuizQuestion) {
    const optionsCount = quiz.options.length;
    const paddedOptions = [...quiz.options];
    while (paddedOptions.length < 4) {
      paddedOptions.push("");
    }
    const isMulti = Array.isArray(quiz.correctIndex);
    setMultiSelect(isMulti);
    setOptionCount(optionsCount);
    setFormData({
      question: quiz.question,
      options: paddedOptions,
      correctIndex: isMulti ? quiz.correctIndex : quiz.correctIndex,
      explanation: quiz.explanation,
    });
    setEditingId(quiz.id);
    setIsAdding(true);
  }

  function toggleCorrectAnswer(index: number) {
    if (multiSelect) {
      const current = formData.correctIndex as number[];
      if (current.includes(index)) {
        setFormData({ ...formData, correctIndex: current.filter((i) => i !== index) });
      } else {
        setFormData({ ...formData, correctIndex: [...current, index].sort((a, b) => a - b) });
      }
    } else {
      setFormData({ ...formData, correctIndex: index });
    }
  }

  function isCorrectAnswer(index: number): boolean {
    if (multiSelect) {
      return (formData.correctIndex as number[]).includes(index);
    }
    return formData.correctIndex === index;
  }

  function resetForm() {
    setOptionCount(4);
    setMultiSelect(false);
    setFormData({
      question: "",
      options: ["", "", "", ""],
      correctIndex: 0,
      explanation: "",
    });
    setEditingId(null);
    setIsAdding(false);
  }

  function updateOption(index: number, value: string) {
    const newOptions = [...formData.options];
    newOptions[index] = value;
    setFormData({ ...formData, options: newOptions });
  }

  // Filter quizzes by search term
  const filteredQuizzes = quizzes.filter(
    (q) =>
      q.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      q.options.some((o) => o.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  // Calculate correct count for display
  const correctCount = multiSelect
    ? (formData.correctIndex as number[]).length
    : 1;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Quản lý Quiz</h1>
          <p className="text-muted-foreground">
            {quizzes.length} câu hỏi trắc nghiệm
          </p>
        </div>
        <Button onClick={() => { resetForm(); setIsAdding(true); }} className="gap-2">
          <Plus className="h-4 w-4" /> Thêm câu hỏi
        </Button>
      </div>

      {/* Add/Edit Form - Compact Modal Style */}
      {isAdding && (
        <Card className="border-primary/50 shadow-lg">
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2 text-lg">
                {editingId ? (
                  <><Edit2 className="h-5 w-5 text-primary" /> Sửa câu hỏi</>
                ) : (
                  <><Plus className="h-5 w-5 text-primary" /> Tạo câu hỏi mới</>
                )}
              </CardTitle>
              <Button variant="ghost" size="icon" onClick={resetForm}>
                <X className="h-4 w-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-5">
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Câu hỏi */}
              <div className="space-y-2">
                <Label className="text-sm font-medium">Câu hỏi</Label>
                <Textarea
                  value={formData.question}
                  onChange={(e) => setFormData({ ...formData, question: e.target.value })}
                  placeholder="Nhập nội dung câu hỏi..."
                  rows={2}
                  className="resize-none"
                />
              </div>

              {/* Tùy chọn - gộp chung 1 hàng */}
              <div className="flex flex-wrap items-center gap-4 p-3 bg-muted/50 rounded-lg">
                <div className="flex items-center gap-2">
                  <Switch
                    id="multi-select"
                    checked={multiSelect}
                    onCheckedChange={(checked) => {
                      setMultiSelect(checked);
                      setFormData({
                        ...formData,
                        correctIndex: checked ? [] as number[] : 0,
                      });
                    }}
                  />
                  <Label htmlFor="multi-select" className="text-sm cursor-pointer whitespace-nowrap">
                    Chọn nhiều đáp án
                  </Label>
                </div>
                <div className="h-4 w-px bg-border hidden sm:block" />
                <div className="flex items-center gap-2">
                  <Label className="text-sm whitespace-nowrap">Số đáp án:</Label>
                  <div className="flex rounded-md border overflow-hidden">
                    {[3, 4].map((n) => (
                      <button
                        key={n}
                        type="button"
                        onClick={() => {
                          setOptionCount(n);
                          const newOptions = [...formData.options];
                          while (newOptions.length < n) newOptions.push("");
                          setFormData({ ...formData, options: newOptions });
                        }}
                        className={`px-3 py-1 text-sm transition-colors ${
                          optionCount === n
                            ? "bg-primary text-primary-foreground"
                            : "bg-background hover:bg-muted"
                        }`}
                      >
                        {n}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Các đáp án */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label className="text-sm font-medium">
                    Đáp án
                    {correctCount > 0 && (
                      <span className="text-primary font-semibold ml-1">
                        ({correctCount} đúng)
                      </span>
                    )}
                  </Label>
                  {multiSelect && (
                    <span className="text-xs text-muted-foreground">
                      Click để đánh dấu đáp án đúng
                    </span>
                  )}
                </div>

                <div className="space-y-2">
                  {formData.options.slice(0, optionCount).map((opt, i) => {
                    const isCorrect = isCorrectAnswer(i);
                    return (
                      <div
                        key={i}
                        onClick={() => toggleCorrectAnswer(i)}
                        className={`group relative flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-all ${
                          isCorrect
                            ? "border-green-500 bg-green-50 dark:bg-green-950/30"
                            : "border-border hover:border-primary/50 hover:bg-muted/50"
                        }`}
                      >
                        {/* Letter Badge */}
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold shrink-0 transition-colors ${
                          isCorrect
                            ? "bg-green-500 text-white"
                            : "bg-muted group-hover:bg-primary/10"
                        }`}>
                          {String.fromCharCode(65 + i)}
                        </div>

                        <Input
                          value={opt}
                          onChange={(e) => updateOption(i, e.target.value)}
                          placeholder={`Đáp án ${i + 1}`}
                          className="flex-1 border-0 bg-transparent focus:bg-background focus:ring-1"
                          onClick={(e) => e.stopPropagation()}
                        />

                        {/* Correct indicator */}
                        {isCorrect && (
                          <div className="absolute right-3">
                            <Check className="h-5 w-5 text-green-500" />
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Giải thích */}
              <div className="space-y-2">
                <Label className="text-sm font-medium">Giải thích</Label>
                <Textarea
                  value={formData.explanation}
                  onChange={(e) => setFormData({ ...formData, explanation: e.target.value })}
                  placeholder="Giải thích vì sao đáp án này đúng..."
                  rows={2}
                  className="resize-none"
                />
              </div>

              {/* Actions */}
              <div className="flex justify-end gap-2 pt-2">
                <Button type="button" variant="outline" onClick={resetForm}>
                  Huỷ
                </Button>
                <Button type="submit">
                  <Check className="h-4 w-4 mr-1" />
                  {editingId ? "Cập nhật" : "Tạo câu hỏi"}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Tìm kiếm câu hỏi..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-9"
        />
      </div>

      {/* Quiz List */}
      {loadingQuizzes ? (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
        </div>
      ) : filteredQuizzes.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12 text-center">
            <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center mb-4">
              <Search className="h-6 w-6 text-muted-foreground" />
            </div>
            <p className="text-muted-foreground">
              {searchTerm ? "Không tìm thấy câu hỏi nào." : "Chưa có câu hỏi nào."}
            </p>
            {!searchTerm && (
              <Button onClick={() => { resetForm(); setIsAdding(true); }} className="mt-4" size="sm">
                <Plus className="h-4 w-4 mr-1" /> Tạo câu hỏi đầu tiên
              </Button>
            )}
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {filteredQuizzes.map((quiz) => {
            const correctSet = Array.isArray(quiz.correctIndex)
              ? new Set(quiz.correctIndex)
              : new Set([quiz.correctIndex]);
            return (
              <Card key={quiz.id} className="group hover:border-primary/30 transition-colors">
                <CardContent className="p-4">
                  <div className="flex items-start gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start gap-2 mb-2">
                        <p className="font-medium leading-relaxed">{quiz.question}</p>
                        {quiz.multiSelect && (
                          <Badge variant="secondary" className="text-xs shrink-0">
                            {correctSet.size} đúng
                          </Badge>
                        )}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 mb-3">
                        {quiz.options.map((opt, i) => (
                          <div
                            key={i}
                            className={`flex items-center gap-2 text-sm px-2.5 py-1.5 rounded-md ${
                              correctSet.has(i)
                                ? "bg-green-100 dark:bg-green-950/50 text-green-700 dark:text-green-400 font-medium"
                                : "bg-muted/50 text-muted-foreground"
                            }`}
                          >
                            <span className="font-semibold">{String.fromCharCode(65 + i)}.</span>
                            <span className="truncate">{opt}</span>
                          </div>
                        ))}
                      </div>

                      <p className="text-sm text-muted-foreground line-clamp-1 flex items-center gap-1.5">
                        <span className="text-primary/70 text-xs">Giải thích:</span>
                        {quiz.explanation}
                      </p>
                    </div>

                    <div className="flex gap-1 shrink-0 opacity-60 group-hover:opacity-100 transition-opacity">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleEdit(quiz)}
                        className="h-8 w-8"
                      >
                        <Edit2 className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleDelete(quiz.id)}
                        className="h-8 w-8 text-destructive hover:text-destructive"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
