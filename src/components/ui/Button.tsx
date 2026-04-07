import type { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost" | "cta";

const focus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2";

const variants: Record<Variant, string> = {
  primary: `bg-accent text-background hover:bg-accent/90 shadow-lg shadow-cyan-500/15 ${focus} focus-visible:outline-accent`,
  secondary: `border border-border bg-surface hover:bg-surface-hover text-foreground ${focus} focus-visible:outline-accent`,
  ghost: `text-muted hover:text-foreground hover:bg-white/5 ${focus} focus-visible:outline-accent`,
  cta: `bg-orange-600 text-white hover:bg-orange-700 shadow-lg shadow-orange-500/25 ${focus} focus-visible:outline-orange-600`,
};

const baseClass =
  "inline-flex items-center justify-center rounded-xl px-5 py-2.5 text-sm font-semibold transition";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  children: ReactNode;
  href?: string;
};

export function Button({
  variant = "primary",
  className = "",
  children,
  href,
  ...props
}: ButtonProps) {
  const cls = `${baseClass} ${variants[variant]} ${className}`;
  if (href) {
    return (
      <a href={href} className={cls}>
        {children}
      </a>
    );
  }
  return (
    <button type="button" className={cls} {...props}>
      {children}
    </button>
  );
}
