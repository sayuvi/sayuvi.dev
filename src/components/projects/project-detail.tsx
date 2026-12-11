import { ArrowUpRight01Icon } from "@hugeicons/core-free-icons";
import { Pulse } from "@/components/effects/loops";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Icon } from "@/components/ui/icon";
import type { Project, ProjectStatus } from "@/content/types";
import { safeExternalUrl } from "@/lib/url";
import { cn } from "@/lib/utils";

const STATUS_DOT: Record<ProjectStatus, string> = {
  Live: "bg-emerald-500",
  "In progress": "bg-vermilion",
  Prototype: "bg-amber-400",
  Concept: "bg-muted-foreground",
};

export function ProjectDetail({ project, className }: { project: Project; className?: string }) {
  const href = project.href ? safeExternalUrl(project.href) : null;

  return (
    <Card className={cn("bg-card/70", className)}>
      <CardHeader>
        <div className="flex items-center justify-between font-mono text-[11px] text-muted-foreground">
          <span className="flex items-center gap-2">
            <Pulse className={cn("size-1.5 rounded-full", STATUS_DOT[project.status])} />
            {project.status}
          </span>
          <span>
            {project.kind} · {project.year}
          </span>
        </div>
        <CardTitle className="pt-3 text-2xl">{project.name}</CardTitle>
        <CardDescription className="font-serif">{project.kanji}</CardDescription>
      </CardHeader>

      <CardContent className="space-y-6">
        <p className="text-sm leading-relaxed text-muted-foreground">{project.summary}</p>
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <Badge key={tag}>{tag}</Badge>
          ))}
        </div>
        <div className="font-mono text-xs text-muted-foreground">
          {href ? (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-foreground hover:text-vermilion"
            >
              Open <Icon icon={ArrowUpRight01Icon} className="size-3.5" />
            </a>
          ) : (
            "No public link yet"
          )}
        </div>
      </CardContent>
    </Card>
  );
}
