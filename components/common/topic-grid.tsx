import { Sparkles, BookOpen, Scale, Compass, Users, Library } from "lucide-react";
import { TopicCard } from "@/components/common/topic-card";
import { TOPICS } from "@/data/topics";

const ICONS = [Scale, Sparkles, Library, BookOpen, Compass, Users];

export function TopicGrid() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {TOPICS.map((t, i) => {
        const Icon = ICONS[i % ICONS.length];
        return (
          <TopicCard
            key={t.key}
            title={t.label}
            short={t.short}
            description={t.description}
            icon={<Icon className="h-5 w-5" />}
            href={`/analyze?topic=${t.key}`}
          />
        );
      })}
    </div>
  );
}
