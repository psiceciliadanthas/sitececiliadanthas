import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type CardTone = "ivory" | "sand" | "forest";
type CardPadding = "none" | "sm" | "md";

const tones: Record<CardTone, string> = {
  ivory: "border border-sand-deep bg-ivory text-forest shadow-soft",
  sand: "bg-sand text-forest",
  forest: "bg-forest text-ivory",
};

const paddings: Record<CardPadding, string> = {
  none: "",
  sm: "p-5",
  md: "p-6 sm:p-8",
};

type CardProps = {
  children: ReactNode;
  tone?: CardTone;
  padding?: CardPadding;
  interactive?: boolean; // levanta levemente ao passar o mouse
  className?: string;
};

// Cartão de conteúdo com cantos arredondados e sombra suave.
export function Card({
  children,
  tone = "ivory",
  padding = "md",
  interactive = false,
  className,
}: CardProps) {
  return (
    <div
      className={cn(
        "rounded-card",
        tones[tone],
        paddings[padding],
        interactive &&
          "transition duration-300 hover:-translate-y-0.5 hover:shadow-lift",
        className,
      )}
    >
      {children}
    </div>
  );
}

type CardTitleProps = {
  children: ReactNode;
  as?: "h2" | "h3" | "h4";
  className?: string;
};

export function CardTitle({ children, as = "h3", className }: CardTitleProps) {
  const Tag = as;
  return <Tag className={cn("text-2xl", className)}>{children}</Tag>;
}

export function CardText({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <p className={cn("mt-3 opacity-80", className)}>{children}</p>;
}
