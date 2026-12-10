"use client";

import React, { useEffect, useState } from "react";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/+-#*";

export default function ScrambleText({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const [display, setDisplay] = useState<string>(text);

  function triggerScramble() {
    let iteration = 0;
    const interval = window.setInterval(() => {
      setDisplay(
        text
          .split("")
          .map((char, idx) => {
            if (char === " " || char === "•" || char === "/") return char;
            if (idx < iteration) return text[idx];
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          })
          .join("")
      );
      iteration += 0.65;
      if (iteration >= text.length) {
        window.clearInterval(interval);
        setDisplay(text);
      }
    }, 24);
    return interval;
  }

  useEffect(() => {
    const id = triggerScramble();
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text]);

  return (
    <span onMouseEnter={() => triggerScramble()} className={className}>
      {display}
    </span>
  );
}
