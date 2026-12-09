import { cn } from "@/lib/utils";

interface ScrollWordsProps {
  text: string;
  className?: string;
}

export function ScrollWords({ text, className }: ScrollWordsProps) {
  const words = text.split(" ");

  return (
    <p data-words className={cn(className)}>
      {words.map((word, i) => (
        <span key={i}>
          {word}
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </p>
  );
}
