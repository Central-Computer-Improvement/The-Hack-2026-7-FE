import type { ElementType } from "react";

export default function RevealText({
  text,
  as: Tag = "h1",
  className = "",
  delay = 0,
  stagger = 45,
}: {
  text: string;
  as?: ElementType;
  className?: string;
  /** Delay in ms before the first word starts revealing. */
  delay?: number;
  /** Delay in ms between each word. */
  stagger?: number;
}) {
  const words = text.split(" ");

  return (
    <Tag className={className}>
      {words.map((word, index) => (
        <span key={index} className="inline-block overflow-hidden align-top">
          <span
            className="auth-reveal-word"
            style={{ animationDelay: `${delay + index * stagger}ms` }}
          >
            {word}
            {index < words.length - 1 ? " " : ""}
          </span>
        </span>
      ))}
    </Tag>
  );
}
