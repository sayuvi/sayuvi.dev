import { DIFFICULTY_STEPS, difficultyLevel } from "@/lib/reports/format";
import { cn } from "@/lib/utils";

export function Difficulty({ value, className }: { value?: string; className?: string }) {
  if (!value) return null;
  const level = difficultyLevel(value);
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      {level > 0 ? (
        <span aria-hidden className="flex gap-[3px]">
          {Array.from({ length: DIFFICULTY_STEPS }, (_, i) => (
            <span key={i} className={cn("size-[5px]", i < level ? "bg-vermilion" : "bg-border")} />
          ))}
        </span>
      ) : null}
      <span>{value}</span>
    </span>
  );
}
