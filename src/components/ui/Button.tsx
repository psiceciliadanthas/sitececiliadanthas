import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

export type ButtonVariant =
  | "primary" // verde profundo: ação principal
  | "secondary" // verde sálvia
  | "outline" // contorno, para fundos claros
  | "ghost" // sem fundo
  | "light" // off-white, para fundos escuros
  | "outlineLight"; // contorno claro, para fundos escuros

export type ButtonSize = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-wide whitespace-nowrap transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-forest text-ivory hover:bg-sage-deep focus-visible:outline-sage",
  secondary:
    "bg-sage text-ivory hover:bg-sage-deep focus-visible:outline-sage",
  outline:
    "border border-forest/30 text-forest hover:border-forest hover:bg-forest hover:text-ivory focus-visible:outline-sage",
  ghost: "text-forest hover:bg-sand focus-visible:outline-sage",
  light: "bg-ivory text-forest hover:bg-sand focus-visible:outline-sand",
  outlineLight:
    "border border-ivory/40 text-ivory hover:border-ivory hover:bg-ivory hover:text-forest focus-visible:outline-sand",
};

const sizes: Record<ButtonSize, string> = {
  md: "h-11 px-6 text-sm",
  lg: "h-12 px-8 text-base",
};

type StyleOptions = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
};

// Classes do botão, caso seja preciso aplicar o mesmo visual em outro elemento.
export function buttonStyles({
  variant = "primary",
  size = "md",
  className,
}: StyleOptions = {}) {
  return cn(base, variants[variant], sizes[size], className);
}

type ButtonOwnProps = StyleOptions & { children: ReactNode };

export type ButtonProps = ButtonOwnProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof ButtonOwnProps>;

// Botão de ação (<button>).
export function Button({
  variant,
  size,
  className,
  children,
  type = "button",
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonStyles({ variant, size, className })}
      {...rest}
    >
      {children}
    </button>
  );
}

export type ButtonLinkProps = ButtonOwnProps & { href: string };

// Botão com aparência de botão que leva a outra página ou link externo.
export function ButtonLink({
  href,
  variant,
  size,
  className,
  children,
}: ButtonLinkProps) {
  const classes = buttonStyles({ variant, size, className });
  const isExternal = /^(https?:|mailto:|tel:)/.test(href);

  if (isExternal) {
    const opensNewTab = /^https?:/.test(href);
    return (
      <a
        href={href}
        className={classes}
        {...(opensNewTab
          ? { target: "_blank", rel: "noopener noreferrer" }
          : {})}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
