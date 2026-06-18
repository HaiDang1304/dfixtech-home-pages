"use client";

import { forwardRef, useEffect, useMemo, useState } from "react";
import { InteractiveLetters } from "@/components/InteractiveLetters";

const SCRAMBLE_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

type ScrambleTextProps = {
  text: string;
  duration?: number;
  speed?: number;
  className?: string;
};

export const ScrambleText = forwardRef<HTMLHeadingElement, ScrambleTextProps>(
  ({ text, duration = 1800, speed = 45, className }, ref) => {
    const initialCharacters = useMemo(() => text.split(""), [text]);
    const [characters, setCharacters] = useState(initialCharacters);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
      const startedAt = Date.now();

      const interval = window.setInterval(() => {
        const elapsed = Date.now() - startedAt;
        const progress = Math.min(elapsed / duration, 1);
        const completedCount = Math.floor(progress * text.length);

        setIsVisible(true);
        setCharacters(
          initialCharacters.map((character, index) => {
            if (character === " ") {
              return " ";
            }

            if (index < completedCount || progress === 1) {
              return character;
            }

            return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
          }),
        );

        if (progress === 1) {
          window.clearInterval(interval);
          setCharacters(initialCharacters);
        }
      }, speed);

      return () => window.clearInterval(interval);
    }, [duration, initialCharacters, speed, text]);

    return (
      <h1
        ref={ref}
        aria-label={text}
        className={className}
        style={{ visibility: isVisible ? "visible" : "hidden" }}
      >
        <InteractiveLetters text={characters.join("")} letterClassName="hero-mask-letter" />
      </h1>
    );
  },
);

ScrambleText.displayName = "ScrambleText";
