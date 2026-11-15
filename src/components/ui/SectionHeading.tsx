import { cn } from "@/lib/cn";
import { Eyebrow } from "./Eyebrow";

type SectionHeadingProps = {
  title: string;
  eyebrow?: string;
  description?: string;
  as?: "h1" | "h2" | "h3";
  align?: "left" | "center";
  tone?: "light" | "dark";
  className?: string;
};

// Cabeçalho padrão de seção: rótulo + título + texto de apoio.
export function SectionHeading({
  title,
  eyebrow,
  description,
  as = "h2",
  align = "left",
  tone = "light",
  className,
}: SectionHeadingProps) {
  const Tag = as;

  return (
    <div
      className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}
    >
      {eyebrow ? <Eyebrow tone={tone}>{eyebrow}</Eyebrow> : null}
      <Tag className={eyebrow ? "mt-4" : undefined}>{title}</Tag>
      {description ? (
        <p
          className={cn(
            "lead mt-5",
            tone === "dark" ? "text-sand" : "text-ink-soft",
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
