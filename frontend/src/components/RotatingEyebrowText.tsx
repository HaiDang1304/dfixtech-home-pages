"use client";

import { useEffect, useState } from "react";

const EYEBROW_TEXTS = ["Welcome To", "Design. Build. Launch."];

type RotatingEyebrowTextProps = {
  interval?: number;
};

export function RotatingEyebrowText({ interval = 2200 }: RotatingEyebrowTextProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((currentIndex) => (currentIndex + 1) % EYEBROW_TEXTS.length);
    }, interval);

    return () => window.clearInterval(timer);
  }, [interval]);

  return (
    <span className="relative inline-grid min-w-[13.5rem] place-items-center overflow-hidden sm:min-w-[20rem]">
      {EYEBROW_TEXTS.map((text, index) => {
        const isActive = index === activeIndex;

        return (
          <span
            key={text}
            className={[
              "col-start-1 row-start-1 transition duration-500 ease-out",
              isActive ? "translate-y-0 opacity-100 blur-0" : "translate-y-3 opacity-0 blur-sm",
            ].join(" ")}
          >
            {text}
          </span>
        );
      })}
    </span>
  );
}
