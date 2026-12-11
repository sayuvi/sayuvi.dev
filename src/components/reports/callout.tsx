import {
  Alert02Icon,
  Bug01Icon,
  CancelCircleIcon,
  CheckmarkCircle02Icon,
  FingerPrintIcon,
  HelpCircleIcon,
  Idea01Icon,
  InformationCircleIcon,
  Search01Icon,
  TextAlignLeftIcon,
} from "@hugeicons/core-free-icons";
import type { IconSvgElement } from "@hugeicons/react";
import type { ReactNode } from "react";
import { Icon } from "@/components/ui/icon";
import type { Fold } from "@/lib/reports/callouts";
import { cn } from "@/lib/utils";

interface Style {
  label: string;
  icon: IconSvgElement;
  frame: string;
  accent: string;
}

const NEUTRAL = { frame: "border-l-muted-foreground/60 bg-secondary/50", accent: "text-muted-foreground" };
const RED = { frame: "border-l-vermilion bg-vermilion/[0.06]", accent: "text-vermilion" };
const VIOLET = { frame: "border-l-violet bg-violet/[0.07]", accent: "text-violet" };
const TEAL = { frame: "border-l-teal bg-teal/[0.07]", accent: "text-teal" };
const GOLD = { frame: "border-l-gold bg-gold/[0.07]", accent: "text-gold" };

const STYLES: Record<string, Style> = {
  abstract: { label: "Abstract", icon: TextAlignLeftIcon, ...NEUTRAL },
  finding: { label: "Finding", icon: Search01Icon, ...RED },
  hypothesis: { label: "Hypothesis", icon: Idea01Icon, ...VIOLET },
  ioc: { label: "IOC", icon: FingerPrintIcon, ...TEAL },
  warning: { label: "Warning", icon: Alert02Icon, ...GOLD },
  failure: { label: "Failure", icon: CancelCircleIcon, ...RED },
  note: { label: "Note", icon: InformationCircleIcon, ...NEUTRAL },
  info: { label: "Info", icon: InformationCircleIcon, ...NEUTRAL },
  tip: { label: "Tip", icon: Idea01Icon, ...TEAL },
  success: { label: "Success", icon: CheckmarkCircle02Icon, ...TEAL },
  question: { label: "Question", icon: HelpCircleIcon, ...VIOLET },
  danger: { label: "Danger", icon: Alert02Icon, ...RED },
  bug: { label: "Bug", icon: Bug01Icon, ...RED },
};

const FALLBACK = STYLES.note as Style;

interface CalloutProps {
  kind: string;
  fold: Fold;
  title: ReactNode;
  hasTitle: boolean;
  children: ReactNode;
}

export function Callout({ kind, fold, title, hasTitle, children }: CalloutProps) {
  const style = STYLES[kind] ?? FALLBACK;
  const label = STYLES[kind] ? style.label : kind.replace(/-/g, " ");
  const frame = cn("my-6 rounded-r-lg border border-l-[3px] border-border", style.frame);

  const heading = (
    <span className="flex items-center gap-2.5">
      <Icon icon={style.icon} className={cn("size-4", style.accent)} />
      <span className={cn("font-mono text-[11px] uppercase tracking-wider", style.accent)}>{label}</span>
      {hasTitle ? <span className="min-w-0 font-medium text-foreground">{title}</span> : null}
    </span>
  );

  const body = children ? (
    <div className="space-y-4 px-4 pb-4 [&>*:first-child]:mt-0 [&>*:last-child]:mb-0">{children}</div>
  ) : null;

  if (fold) {
    return (
      <details open={fold === "open"} className={cn(frame, "group")}>
        <summary className="cursor-pointer list-none px-4 py-3 outline-none focus-visible:ring-2 focus-visible:ring-ring/60 [&::-webkit-details-marker]:hidden">
          <span className="flex items-center justify-between gap-3">
            {heading}
            <span
              aria-hidden
              className="font-mono text-xs text-muted-foreground transition-transform group-open:rotate-90"
            >
              ›
            </span>
          </span>
        </summary>
        {body}
      </details>
    );
  }

  return (
    <div role="note" className={frame}>
      <div className="px-4 py-3">{heading}</div>
      {body}
    </div>
  );
}
