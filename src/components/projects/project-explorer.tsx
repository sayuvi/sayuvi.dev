"use client";

import { type CSSProperties, useRef, useState } from "react";
import { useGSAP } from "@/animations/core/register";
import { enterRows, syncSelection } from "@/animations/projects";
import { ProjectDetail } from "@/components/projects/project-detail";
import { Spotlight } from "@/components/shared/spotlight";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { projectKinds, projects } from "@/content/projects";
import { cn } from "@/lib/utils";

const COLLAPSED: CSSProperties = { height: 0, opacity: 0, visibility: "hidden" };
const OPEN_BY_DEFAULT = projects[0].id;

export function ProjectExplorer() {
  const [kind, setKind] = useState<string>("All");
  const [activeId, setActiveId] = useState(projects[0].id);
  const root = useRef<HTMLDivElement>(null);
  const filterChanged = useRef(false);
  const selectionChanged = useRef(false);

  const visible = projects.filter((p) => kind === "All" || p.kind === kind);
  const selected = visible.find((p) => p.id === activeId) ?? visible[0];
  const selectedId = selected?.id;

  useGSAP(
    () => {
      if (!filterChanged.current) {
        filterChanged.current = true;
        return;
      }
      if (root.current) enterRows(root.current);
    },
    { scope: root, dependencies: [kind] },
  );

  useGSAP(
    () => {
      if (root.current) syncSelection(root.current, selectedId, { swapCard: selectionChanged.current });
      selectionChanged.current = true;
    },
    { scope: root, dependencies: [selectedId, kind] },
  );

  return (
    <div ref={root}>
      <Tabs value={kind} onValueChange={setKind}>
        <TabsList className="no-scrollbar max-w-full overflow-x-auto">
          {projectKinds.map((k) => (
            <TabsTrigger key={k} value={k}>
              {k}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      <div className="mt-8 grid gap-10 md:mt-10 lg:grid-cols-[1.1fr_1fr]">
        <ul className="border-t border-border">
          {visible.map((project, index) => {
            const open = selectedId === project.id;
            return (
              <li key={project.id} data-row className="border-b border-border">
                <button
                  type="button"
                  aria-expanded={open}
                  onClick={() => setActiveId(project.id)}
                  onPointerEnter={(e) => e.pointerType === "mouse" && setActiveId(project.id)}
                  onFocus={() => setActiveId(project.id)}
                  className="flex w-full items-baseline gap-3 py-5 text-left outline-none focus-visible:text-vermilion md:gap-4 md:py-6"
                >
                  <span className="font-mono text-xs text-muted-foreground">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span
                    data-title
                    data-id={project.id}
                    className={cn(
                      "text-3xl font-medium tracking-tight transition-colors duration-300 sm:text-4xl xl:text-5xl",
                      open ? "text-foreground" : "text-muted-foreground/40",
                    )}
                  >
                    {project.name}
                  </span>
                  <span data-star data-id={project.id} aria-hidden className="text-vermilion">
                    ✦
                  </span>
                  <span className="ml-auto font-serif text-sm text-muted-foreground">{project.kanji}</span>
                </button>

                <div
                  data-inline-detail
                  data-id={project.id}
                  style={project.id === OPEN_BY_DEFAULT ? undefined : COLLAPSED}
                  className="overflow-hidden lg:hidden"
                >
                  <div className="pb-6">
                    <ProjectDetail project={project} />
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        <div className="hidden lg:sticky lg:top-28 lg:block lg:self-start">
          {selected && (
            <div key={selected.id} data-detail-card>
              <Spotlight className="rounded-xl">
                <ProjectDetail project={selected} />
              </Spotlight>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
