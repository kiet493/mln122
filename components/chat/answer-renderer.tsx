"use client";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { cn } from "@/lib/utils";

interface AnswerRendererProps {
  content: string;
  className?: string;
}

const SECTION_CONFIG = {
  "Things to Remember": {
    icon: "✅",
    color: "bg-emerald-50 border-emerald-200 dark:bg-emerald-950/30 dark:border-emerald-800",
    titleColor: "text-emerald-700 dark:text-emerald-400",
  },
  "Quick Explanation": {
    icon: "🧠",
    color: "bg-blue-50 border-blue-200 dark:bg-blue-950/30 dark:border-blue-800",
    titleColor: "text-blue-700 dark:text-blue-400",
  },
  "Example": {
    icon: "📌",
    color: "bg-orange-50 border-orange-200 dark:bg-orange-950/30 dark:border-orange-800",
    titleColor: "text-orange-700 dark:text-orange-400",
  },
  "Common Mistakes": {
    icon: "⚠️",
    color: "bg-red-50 border-red-200 dark:bg-red-950/30 dark:border-red-800",
    titleColor: "text-red-700 dark:text-red-400",
  },
  "Memory Trick": {
    icon: "🎯",
    color: "bg-purple-50 border-purple-200 dark:bg-purple-950/30 dark:border-purple-800",
    titleColor: "text-purple-700 dark:text-purple-400",
  },
  "30-Second Summary": {
    icon: "📝",
    color: "bg-slate-100 border-slate-300 dark:bg-slate-800 dark:border-slate-700",
    titleColor: "text-slate-700 dark:text-slate-300",
  },
};

export function AnswerRenderer({ content, className }: AnswerRendererProps) {
  const sections = parseSections(content);

  if (sections.length === 0) {
    return (
      <div className={cn("prose prose-sm dark:prose-invert max-w-none", className)}>
        <ReactMarkdown remarkPlugins={[remarkGfm]}>{content}</ReactMarkdown>
      </div>
    );
  }

  return (
    <div className={cn("space-y-4", className)}>
      {sections.map((section, idx) => {
        const config = SECTION_CONFIG[section.title as keyof typeof SECTION_CONFIG];

        if (config) {
          return (
            <div
              key={idx}
              className={cn(
                "rounded-lg border p-4",
                config.color
              )}
            >
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xl">{config.icon}</span>
                <h3 className={cn("font-semibold", config.titleColor)}>
                  {section.title}
                </h3>
              </div>
              <div className="prose prose-sm dark:prose-invert max-w-none">
                <ReactMarkdown remarkPlugins={[remarkGfm]}>
                  {section.content}
                </ReactMarkdown>
              </div>
            </div>
          );
        }

        return (
          <ReactMarkdown
            key={idx}
            remarkPlugins={[remarkGfm]}
            className="prose prose-sm dark:prose-invert max-w-none"
          >
            {section.raw}
          </ReactMarkdown>
        );
      })}
    </div>
  );
}

function parseSections(content: string) {
  const sections: {
    title: string;
    content: string;
    raw: string;
  }[] = [];

  // Match header lines like "✅ Things to Remember", "🧠 Quick Explanation", etc.
  const headerPattern = /^[✅🧠📌⚠️🎯📝]\s*\*\*(.+?)\*\*/gm;
  const parts = content.split(headerPattern);

  // If no headers found, return empty to render as plain markdown
  if (parts.length < 3) {
    return [];
  }

  // parts[0] is before first header, parts[1], parts[2], etc. are (title, content) pairs
  for (let i = 1; i < parts.length; i += 2) {
    const title = parts[i];
    const rawContent = parts[i + 1] || "";
    // Clean up the content - remove horizontal rules and clean whitespace
    const content = rawContent
      .replace(/^---$/gm, "")
      .replace(/^={3,}$/gm, "")
      .trim();

    if (title && content) {
      sections.push({ title, content, raw: rawContent });
    }
  }

  return sections;
}
