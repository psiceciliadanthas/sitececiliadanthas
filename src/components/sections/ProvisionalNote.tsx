import type { ReactNode } from "react";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { cn } from "@/lib/cn";
import { hidePlaceholders } from "@/lib/placeholders";

type ProvisionalNoteProps = {
  children: ReactNode;
  className?: string;
};

// Aviso visível de conteúdo ainda não definido. Remova quando o texto real entrar.
export function ProvisionalNote({ children, className }: ProvisionalNoteProps) {
  // Na publicação (interruptor ligado), o aviso não aparece.
  if (hidePlaceholders) return null;

  return (
    <Card tone="sand" padding="sm" className={cn("border border-dashed border-sage/50", className)}>
      <Badge>Conteúdo provisório</Badge>
      <p className="mt-3 text-ink-soft">{children}</p>
    </Card>
  );
}
