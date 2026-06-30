import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface TopicCardProps {
  title: string;
  short: string;
  description: string;
  href: string;
  icon?: React.ReactNode;
}

export function TopicCard({ title, short, description, href, icon }: TopicCardProps) {
  return (
    <Card className="group relative h-full overflow-hidden transition-all hover:-translate-y-0.5 hover:shadow-lg">
      <CardHeader>
        <div className="flex items-start justify-between">
          <Badge variant="accent">{short}</Badge>
          {icon && <span className="text-primary">{icon}</span>}
        </div>
        <CardTitle className="mt-2 text-lg">{title}</CardTitle>
        <CardDescription className="line-clamp-3">{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <Link
          href={href}
          className="inline-flex items-center text-sm font-medium text-primary hover:gap-2 transition-all"
        >
          Khám phá <ArrowRight className="ml-1 h-4 w-4" />
        </Link>
      </CardContent>
    </Card>
  );
}
