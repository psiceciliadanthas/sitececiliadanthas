import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Container, type ContainerSize } from "./Container";

export type SectionTone = "ivory" | "sand" | "forest";
type SectionSize = "sm" | "md" | "lg";

const tones: Record<SectionTone, string> = {
  ivory: "bg-ivory text-forest",
  sand: "bg-sand text-forest",
  forest: "bg-forest text-ivory [&_:focus-visible]:outline-sand",
};

// Espaçamento vertical padrão entre blocos de página
const paddings: Record<SectionSize, string> = {
  sm: "py-12 sm:py-16",
  md: "py-16 sm:py-24",
  lg: "py-24 sm:py-32",
};

type SectionProps = {
  id?: string;
  tone?: SectionTone;
  size?: SectionSize;
  containerSize?: ContainerSize;
  className?: string;
  children: ReactNode;
};

// Bloco de página: define fundo, espaçamento vertical e largura do conteúdo.
export function Section({
  id,
  tone = "ivory",
  size = "md",
  containerSize = "default",
  className,
  children,
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn("relative", tones[tone], paddings[size], className)}
    >
      <Container size={containerSize}>{children}</Container>
    </section>
  );
}
