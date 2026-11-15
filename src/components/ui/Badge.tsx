import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type BadgeTone = "sage" | "sand" | "dark";

const tones: Record<BadgeTone, string> = {
  sage: "border border-sage/25 bg-sage-mist text-forest",
  sand: "border border-sand-deep bg-sand text-forest",
  dark: "border border-ivory/30 text-ivory", // sobre fundo verde profundo
};

type BadgeProps = {
  children: ReactNode;
  tone?: BadgeTone;
  className?: string;
};

// Etiqueta pequena e arredondada (áreas de atuação, status).
export function Badge({ children, tone = "sage", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3.5 py-1 text-xs font-medium tracking-wide",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
