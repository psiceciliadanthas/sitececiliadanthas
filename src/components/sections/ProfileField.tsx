import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/cn";
import { hidePlaceholders } from "@/lib/placeholders";

export type ProfileFieldData = {
  label: string;
  hint: string; // orientação do que escrever
  value?: string; // quando preenchido, o campo vira conteúdo normal
};

type ProfileFieldProps = ProfileFieldData & {
  tone?: "light" | "dark"; // "dark" = sobre fundo verde profundo
  className?: string;
};

// Campo de informação pessoal. Vazio: aparece como "Preencher" (tracejado).
// Preenchido: aparece como texto definitivo, sem aviso.
export function ProfileField({
  label,
  hint,
  value,
  tone = "light",
  className,
}: ProfileFieldProps) {
  const dark = tone === "dark";

  if (value) {
    return (
      <div
        className={cn(
          "border-l-2 pl-5",
          dark ? "border-sand" : "border-sage",
          className,
        )}
      >
        <p className={cn("eyebrow", dark ? "text-sand" : "text-sage-deep")}>{label}</p>
        <p className="mt-2">{value}</p>
      </div>
    );
  }

  // Na publicação (interruptor ligado), campos vazios não aparecem.
  if (hidePlaceholders) return null;

  return (
    <div
      className={cn(
        "rounded-card border border-dashed p-5",
        dark ? "border-ivory/30" : "border-sage/50 bg-ivory/60",
        className,
      )}
    >
      <Badge tone={dark ? "dark" : "sage"}>Preencher</Badge>
      <p className="mt-3 font-medium">{label}</p>
      <p className={cn("mt-1 text-sm", dark ? "text-sand" : "text-ink-soft")}>{hint}</p>
    </div>
  );
}
