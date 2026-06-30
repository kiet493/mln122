"use client";

import { Sparkles } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { REFLECTION_PROMPTS } from "@/data/reflections";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export function ReflectionPrompts() {
  return (
    <aside>
      <Card>
        <CardHeader>
          <CardTitle className="text-base inline-flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-primary" /> Câu hỏi gợi mở
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {REFLECTION_PROMPTS.map((p, i) => (
            <div
              key={i}
              className="rounded-md border bg-muted/30 p-3 text-sm leading-relaxed transition-colors hover:bg-accent/10"
            >
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="text-[10px]">
                  #{i + 1}
                </Badge>
                <span className="text-xs text-muted-foreground">Gợi ý</span>
              </div>
              <p className="mt-1">{p}</p>
            </div>
          ))}
          <Button asChild variant="outline" className="w-full">
            <a href="/analyze">Hỏi AI ngay</a>
          </Button>
        </CardContent>
      </Card>
    </aside>
  );
}
