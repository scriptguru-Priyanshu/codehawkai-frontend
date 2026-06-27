"use client";

import { useEffect, useState } from "react";

type TypewriterTextProps = {
  words: string[];
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseTime?: number;
};

export function TypewriterText({
  words,
  typingSpeed = 70,
  deletingSpeed = 35,
  pauseTime = 1200,
}: TypewriterTextProps) {
  const [wordIndex, setWordIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = words[wordIndex];

    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          const nextText = currentWord.slice(0, displayText.length + 1);
          setDisplayText(nextText);

          if (nextText === currentWord) {
            setTimeout(() => setIsDeleting(true), pauseTime);
          }
        } else {
          const nextText = currentWord.slice(0, displayText.length - 1);
          setDisplayText(nextText);

          if (nextText === "") {
            setIsDeleting(false);
            setWordIndex((prev) => (prev + 1) % words.length);
          }
        }
      },
      isDeleting ? deletingSpeed : typingSpeed
    );

    return () => clearTimeout(timeout);
  }, [
    displayText,
    isDeleting,
    wordIndex,
    words,
    typingSpeed,
    deletingSpeed,
    pauseTime,
  ]);

  return (
    <span>
      {displayText}
      <span className="ml-1 inline-block animate-pulse text-indigo-300">|</span>
    </span>
  );
}