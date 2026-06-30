import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface DifficultyBadgeProps {
  level: "beginner" | "intermediate" | "advanced";
  className?: string;
}

const LABELS: Record<DifficultyBadgeProps["level"], { label: string; variant: "success" | "warning" | "default" }> = {
  beginner: { label: "Cơ bản", variant: "success" },
  intermediate: { label: "Trung bình", variant: "warning" },
  advanced: { label: "Nâng cao", variant: "default" },
};

export function DifficultyBadge({ level, className }: DifficultyBadgeProps) {
  const { label, variant } = LABELS[level];
  return (
    <Badge variant={variant} className={cn("uppercase tracking-wide text-[10px]", className)}>
      {label}
    </Badge>
  );
}
