import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export type ContainerSize = "narrow" | "default" | "wide";

const sizes: Record<ContainerSize, string> = {
  narrow: "max-w-3xl", // textos longos
  default: "max-w-5xl",
  wide: "max-w-6xl",
};

type ContainerProps = {
  children: ReactNode;
  size?: ContainerSize;
  className?: string;
};

// Limita a largura do conteúdo e aplica o espaçamento lateral padrão do site.
export function Container({
  children,
  size = "default",
  className,
}: ContainerProps) {
  return (
    <div className={cn("mx-auto w-full px-6 sm:px-8", sizes[size], className)}>
      {children}
    </div>
  );
}
