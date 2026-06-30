"use client";

import { useState, useEffect, useRef } from "react";
import type { HistoryEntry } from "@/types";
import { HISTORY_TIMELINE, CATEGORY_CONFIG } from "@/data/history";
import { cn } from "@/lib/utils";
import { ChevronRight, X, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface InteractiveTimelineProps {
  onSelectEvent?: (event: HistoryEntry) => void;
}

export function InteractiveTimeline({ onSelectEvent }: InteractiveTimelineProps) {
  const [selectedEvent, setSelectedEvent] = useState<HistoryEntry | null>(null);
  const [visibleEvents, setVisibleEvents] = useState<Set<string>>(new Set());
  const eventRefs = useRef<Map<string, HTMLDivElement>>(new Map());

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("data-id");
            if (id) {
              setVisibleEvents((prev) => new Set([...prev, id]));
            }
          }
        });
      },
      { threshold: 0.2, rootMargin: "0px 0px -50px 0px" }
    );

    eventRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleSelectEvent = (event: HistoryEntry) => {
    setSelectedEvent(event);
    onSelectEvent?.(event);
  };

  const getRelatedEvents = (ids?: string[]) => {
    if (!ids) return [];
    return HISTORY_TIMELINE.filter((e) => ids.includes(e.id));
  };

  return (
    <>

      {/* Timeline */}
      <div className="relative">
        {/* Central Line */}
        <div className="absolute left-1/2 top-0 h-full w-0.5 -translate-x-1/2 bg-gradient-to-b from-primary/20 via-primary/50 to-primary/20" />

        {/* Events */}
        <div className="space-y-12">
          {HISTORY_TIMELINE.map((event, index) => {
            const isLeft = index % 2 === 0;
            const isVisible = visibleEvents.has(event.id);
            const categoryConfig = CATEGORY_CONFIG[event.category];
            const relatedEvents = getRelatedEvents(event.relatedIds);

            return (
              <div
                key={event.id}
                ref={(el) => {
                  if (el) eventRefs.current.set(event.id, el);
                }}
                data-id={event.id}
                className={cn(
                  "relative flex items-center transition-all duration-700",
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12",
                  isLeft ? "justify-start pr-[calc(50%+2rem)]" : "justify-end pl-[calc(50%+2rem)]"
                )}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                {/* Dot on timeline */}
                <div className="absolute left-1/2 top-8 -translate-x-1/2 z-10">
                  <div className="group relative">
                    <div
                      className={cn(
                        "h-5 w-5 rounded-full border-2 border-background shadow-lg transition-all duration-300",
                        selectedEvent?.id === event.id
                          ? "scale-150 bg-primary"
                          : "bg-card hover:scale-125"
                      )}
                    />
                    <div className="absolute -inset-3 rounded-full bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </div>

                {/* Year Badge */}
                <div
                  className={cn(
                    "absolute left-1/2 -translate-x-1/2 top-0",
                    "bg-card border rounded-full px-3 py-1 text-sm font-bold shadow-sm"
                  )}
                >
                  <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                    {event.year}
                  </span>
                </div>

                {/* Event Card */}
                <div
                  onClick={() => handleSelectEvent(event)}
                  className={cn(
                    "group relative w-full max-w-md cursor-pointer",
                    "rounded-xl border bg-card p-5 shadow-md",
                    "transition-all duration-300",
                    "hover:shadow-xl hover:scale-[1.02]",
                    "hover:border-primary/50",
                    selectedEvent?.id === event.id && "ring-2 ring-primary"
                  )}
                >
                  {/* Glow effect on hover */}
                  <div className="absolute -inset-px rounded-xl bg-gradient-to-r from-primary/0 via-primary/20 to-primary/0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                  <div className="relative">
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <div className="flex items-center gap-2">
                        <span className="text-xl">{categoryConfig.icon}</span>
                        <Badge variant="outline" className="text-xs">
                          {categoryConfig.label}
                        </Badge>
                      </div>
                      <ChevronRight className="h-4 w-4 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
                    </div>

                    <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors">
                      {event.title}
                    </h3>
                    <p className="text-sm text-muted-foreground line-clamp-3">
                      {event.excerpt}
                    </p>

                    {/* Related events preview */}
                    {relatedEvents.length > 0 && (
                      <div className="mt-3 pt-3 border-t">
                        <p className="text-xs text-muted-foreground mb-2">Liên quan:</p>
                        <div className="flex flex-wrap gap-1">
                          {relatedEvents.slice(0, 2).map((rel) => (
                            <span
                              key={rel.id}
                              className="inline-flex items-center gap-1 rounded-full bg-muted px-2 py-0.5 text-xs"
                            >
                              <span>{CATEGORY_CONFIG[rel.category].icon}</span>
                              {rel.year}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Event Detail Panel */}
      {selectedEvent && (
        <EventDetailPanel
          event={selectedEvent}
          relatedEvents={getRelatedEvents(selectedEvent.relatedIds)}
          onClose={() => setSelectedEvent(null)}
          onSelectRelated={(event) => setSelectedEvent(event)}
        />
      )}
    </>
  );
}

interface EventDetailPanelProps {
  event: HistoryEntry;
  relatedEvents: HistoryEntry[];
  onClose: () => void;
  onSelectRelated: (event: HistoryEntry) => void;
}

function EventDetailPanel({ event, relatedEvents, onClose, onSelectRelated }: EventDetailPanelProps) {
  const categoryConfig = CATEGORY_CONFIG[event.category];

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-40 bg-black/30 backdrop-blur-sm animate-in fade-in duration-200"
        onClick={onClose}
      />

      {/* Panel */}
      <div className="fixed right-0 top-0 z-50 h-full w-full max-w-xl overflow-auto bg-background shadow-2xl animate-in slide-in-from-right duration-300">
        {/* Header */}
        <div className="sticky top-0 z-10 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
          <div className="flex items-center justify-between p-4">
            <div className="flex items-center gap-3">
              <span className="text-2xl">{categoryConfig.icon}</span>
              <div>
                <Badge variant="outline" className="mb-1">{categoryConfig.label}</Badge>
                <h2 className="text-xl font-bold">{event.title}</h2>
                <p className="text-sm text-muted-foreground">{event.year}</p>
              </div>
            </div>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Excerpt */}
          <div className="rounded-lg bg-primary/5 border p-4">
            <p className="text-base leading-relaxed">{event.excerpt}</p>
          </div>

          {/* Full content */}
          <div className="prose prose-sm dark:prose-invert max-w-none">
            <div dangerouslySetInnerHTML={{ __html: formatMarkdown(event.content) }} />
          </div>

          {/* Related events */}
          {relatedEvents.length > 0 && (
            <div className="border-t pt-6">
              <h3 className="flex items-center gap-2 text-lg font-semibold mb-4">
                <Sparkles className="h-4 w-4 text-primary" />
                Sự kiện liên quan
              </h3>
              <div className="space-y-3">
                {relatedEvents.map((rel) => (
                  <button
                    key={rel.id}
                    onClick={() => onSelectRelated(rel)}
                    className="w-full text-left rounded-lg border p-4 transition-all hover:border-primary hover:bg-primary/5 group"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-lg">{CATEGORY_CONFIG[rel.category].icon}</span>
                      <span className="font-semibold group-hover:text-primary">{rel.title}</span>
                      <Badge variant="outline" className="ml-auto">{rel.year}</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground line-clamp-2">{rel.excerpt}</p>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

function formatMarkdown(text: string): string {
  return text
    .split("\n")
    .map((line) => {
      // Headers
      if (line.startsWith("## ")) {
        return `<h2 class="text-lg font-bold mt-6 mb-3">${line.slice(3)}</h2>`;
      }
      if (line.startsWith("### ")) {
        return `<h3 class="text-base font-semibold mt-4 mb-2">${line.slice(4)}</h3>`;
      }
      // Bold
      if (line.startsWith("**") && line.endsWith("**")) {
        return `<p class="font-semibold">${line.slice(2, -2)}</p>`;
      }
      // Lists
      if (line.startsWith("- ")) {
        return `<li class="ml-4">${line.slice(2)}</li>`;
      }
      if (line.match(/^\d+\. /)) {
        return `<li class="ml-4 list-decimal">${line.replace(/^\d+\. /, "")}</li>`;
      }
      // Empty line
      if (line.trim() === "") {
        return "";
      }
      // Regular paragraph
      return `<p class="mb-2">${line}</p>`;
    })
    .join("");
}
