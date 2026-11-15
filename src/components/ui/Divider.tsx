import { cn } from "@/lib/cn";

type DividerProps = {
  short?: boolean; // traço curto decorativo em sálvia
  tone?: "light" | "dark";
  className?: string;
};

// Linha fina de separação.
export function Divider({ short = false, tone = "light", className }: DividerProps) {
  const color = short
    ? "bg-sage"
    : tone === "dark"
      ? "bg-ivory/20"
      : "bg-sand-deep";

  return (
    <hr
      className={cn("h-px border-0", short ? "w-14" : "w-full", color, className)}
    />
  );
}
