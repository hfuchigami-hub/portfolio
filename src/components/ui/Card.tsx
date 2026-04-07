import type { ReactNode } from "react";

type CardProps = {
  children: ReactNode;
  className?: string;
};

export function Card({ children, className = "" }: CardProps) {
  return (
    <div
      className={`rounded-xl border border-border bg-surface/80 p-6 shadow-card backdrop-blur-sm transition hover:border-accent/25 hover:bg-surface ${className}`}
    >
      {children}
    </div>
  );
}
