import { Section } from "@/components/layout/section";
import { ProjectExplorer } from "@/components/projects/project-explorer";

export function ProjectsSection() {
  return (
    <Section
      id="projects"
      kanji="作品"
      label="Projects"
      background={<div className="shoji pointer-events-none absolute inset-0" />}
    >
      <ProjectExplorer />
    </Section>
  );
}
