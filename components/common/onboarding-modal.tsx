"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ChevronRight, Sparkles, BookOpen, Lightbulb, BrainCircuit, CheckCircle, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface OnboardingStep {
  icon: React.ReactNode;
  title: string;
  description: string;
  action?: string;
}

const STEPS: OnboardingStep[] = [
  {
    icon: <Sparkles className="h-8 w-8 text-primary" />,
    title: "Chào mừng đến với MarxLens!",
    description:
      "MarxLens là nền tảng học tập thông minh hỗ trợ môn Kinh tế Chính trị Mác - Lênin (MLN122) với sức mạnh của AI.",
    action: "Bắt đầu",
  },
  {
    icon: <BrainCircuit className="h-8 w-8 text-primary" />,
    title: "Phân tích tình huống bằng AI",
    description:
      "Đặt câu hỏi và nhận phân tích chi tiết từ AI. Bạn có thể chọn cấp độ phân tích phù hợp: Cơ bản, Trung bình, hoặc Nâng cao.",
    action: "Tiếp tục",
  },
  {
    icon: <BookOpen className="h-8 w-8 text-primary" />,
    title: "Học lý thuyết và ôn tập",
    description:
      "Đọc 5 chương lý thuyết, làm quiz trắc nghiệm, và sử dụng flashcards để ghi nhớ các khái niệm quan trọng.",
    action: "Tiếp tục",
  },
  {
    icon: <Lightbulb className="h-8 w-8 text-primary" />,
    title: "Thực hành với tình huống",
    description:
      "Áp dụng kiến thức vào các tình huống thực tế của Việt Nam. Đánh dấu bookmark các bài học yêu thích.",
    action: "Hoàn tất",
  },
];

export function OnboardingModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const router = useRouter();

  useEffect(() => {
    const hasSeenOnboarding = localStorage.getItem("marxlens-onboarding-seen");
    if (!hasSeenOnboarding) {
      setIsOpen(true);
    }
  }, []);

  function handleComplete() {
    localStorage.setItem("marxlens-onboarding-seen", "true");
    setIsOpen(false);
  }

  function handleSkip() {
    handleComplete();
  }

  function handleNext() {
    if (currentStep < STEPS.length - 1) {
      setCurrentStep((s) => s + 1);
    } else {
      handleComplete();
    }
  }

  function handleStartExplore() {
    handleComplete();
    router.push("/analyze");
  }

  if (!isOpen) return null;

  const step = STEPS[currentStep];
  const isLastStep = currentStep === STEPS.length - 1;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
      <Card className="w-full max-w-md mx-4">
        <CardContent className="p-8">
          <div className="flex justify-end">
            <button
              onClick={handleSkip}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="flex flex-col items-center text-center space-y-6">
            <div className="p-4 rounded-full bg-primary/10">
              {step.icon}
            </div>

            <div className="space-y-2">
              <h2 className="text-2xl font-bold">{step.title}</h2>
              <p className="text-muted-foreground leading-relaxed">
                {step.description}
              </p>
            </div>

            {/* Progress dots */}
            <div className="flex gap-2">
              {STEPS.map((_, i) => (
                <div
                  key={i}
                  className={`h-2 rounded-full transition-all ${
                    i === currentStep
                      ? "w-6 bg-primary"
                      : i < currentStep
                        ? "w-2 bg-primary/50"
                        : "w-2 bg-muted"
                  }`}
                />
              ))}
            </div>

            <div className="flex gap-3 w-full pt-4">
              {isLastStep ? (
                <>
                  <Button variant="outline" className="flex-1" onClick={handleSkip}>
                    Bỏ qua
                  </Button>
                  <Button className="flex-1 gap-2" onClick={handleStartExplore}>
                    Khám phá ngay
                    <Sparkles className="h-4 w-4" />
                  </Button>
                </>
              ) : (
                <>
                  <Button variant="ghost" className="flex-1" onClick={handleSkip}>
                    Bỏ qua
                  </Button>
                  <Button className="flex-1 gap-2" onClick={handleNext}>
                    {step.action}
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
