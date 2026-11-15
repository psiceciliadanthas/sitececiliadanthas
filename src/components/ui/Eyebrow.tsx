import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type EyebrowProps = {
  children: ReactNode;
  tone?: "light" | "dark"; // "dark" = usado sobre fundo verde profundo
  className?: string;
};

// Rótulo pequeno em caixa-alta, usado acima de títulos.
export function Eyebrow({ children, tone = "light", className }: EyebrowProps) {
  return (
    <p
      className={cn(
        "eyebrow",
        tone === "dark" ? "text-sand" : "text-sage-deep",
        className,
      )}
    >
      {children}
    </p>
  );
}
