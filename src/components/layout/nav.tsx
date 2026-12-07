const LINKS = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "stack", label: "Stack" },
  { id: "contact", label: "Contact" },
] as const;

const SECTION_IDS = ["top", ...LINKS.map((link) => link.id)];

export function Nav() {
  return <>nav</>;
}
