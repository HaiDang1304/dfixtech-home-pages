"use client";

import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

type InteractiveLettersProps = {
  text: string;
  className?: string;
  letterClassName?: string;
};

function getHoverRotation(index: number) {
  return `${index % 2 === 0 ? -3 : 3}deg`;
}

export function InteractiveLetters({
  text,
  className,
  letterClassName,
}: InteractiveLettersProps) {
  return (
    <span className={cn("inline-block whitespace-nowrap", className)}>
      {text.split("").map((character, index) => (
        <span
          key={`${character}-${index}`}
          aria-hidden="true"
          className={cn(
            "interactive-letter inline-block min-w-[0.54em] text-center",
            letterClassName,
          )}
          style={{ "--letter-hover-rotate": getHoverRotation(index) } as CSSProperties}
        >
          {character === " " ? "\u00A0" : character}
        </span>
      ))}
    </span>
  );
}
