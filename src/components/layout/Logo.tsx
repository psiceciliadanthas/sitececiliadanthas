import Link from "next/link";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/cn";

type LogoProps = {
  tone?: "light" | "dark"; // "dark" = usado sobre fundo verde profundo
  className?: string;
};

// Marca em texto: primeiro nome em serifa regular, sobrenome em itálico.
// Quando houver logotipo definitivo, basta trocar este componente.
export function Logo({ tone = "light", className }: LogoProps) {
  const [first, ...rest] = siteConfig.name.split(" ");

  return (
    <Link
      href="/"
      aria-label={`${siteConfig.name} — página inicial`}
      className={cn(
        "inline-block font-display text-2xl font-medium tracking-tight",
        tone === "dark" ? "text-ivory" : "text-forest",
        className,
      )}
    >
      {first}
      {rest.length > 0 ? <span className="italic"> {rest.join(" ")}</span> : null}
    </Link>
  );
}
