"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/ui/Container";
import { navigation, visibleChildren } from "@/data/navigation";
import { cn } from "@/lib/cn";
import { Logo } from "./Logo";

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={cn("h-4 w-4 transition-transform duration-200", open && "rotate-180")}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

// Menu suspenso do computador: abre ao passar o mouse, ao clicar ou pelo teclado.
function DesktopDropdown({
  label,
  items,
  pathname,
}: {
  label: string;
  items: ReturnType<typeof visibleChildren>;
  pathname: string;
}) {
  const [open, setOpen] = useState(false);
  const wrapper = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const panelId = `submenu-${label.toLowerCase()}`;
  const active = items.some((item) => isActive(pathname, item.href));

  // Fecha ao trocar de página.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Esc fecha e devolve o foco ao botão; clique fora fecha.
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        trigger.current?.focus();
      }
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!wrapper.current?.contains(event.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  if (items.length === 0) return null;

  return (
    <div
      ref={wrapper}
      className="relative"
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") setOpen(true);
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === "mouse") setOpen(false);
      }}
      onBlur={(event) => {
        if (!wrapper.current?.contains(event.relatedTarget as Node | null)) setOpen(false);
      }}
    >
      <button
        ref={trigger}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
        className={cn(
          "inline-flex items-center gap-1 text-sm transition-colors",
          active
            ? "font-medium text-forest underline decoration-sage decoration-2 underline-offset-[10px]"
            : "text-ink-soft hover:text-forest",
        )}
      >
        {label}
        <Chevron open={open} />
      </button>

      {/* pt-3 mantém o painel "colado" ao botão, sem falha ao mover o mouse */}
      <div
        id={panelId}
        className={cn("absolute left-1/2 top-full z-50 w-80 -translate-x-1/2 pt-3", !open && "hidden")}
      >
        <ul className="rounded-card border border-sand-deep bg-ivory p-2 shadow-lift">
          {items.map((item) => {
            const itemActive = isActive(pathname, item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={itemActive ? "page" : undefined}
                  className="block rounded-lg px-4 py-3 transition-colors hover:bg-sand focus-visible:bg-sand"
                >
                  <span
                    className={cn(
                      "block font-display text-lg leading-snug",
                      itemActive ? "text-sage-deep" : "text-forest",
                    )}
                  >
                    {item.label}
                  </span>
                  {item.description ? (
                    <span className="mt-0.5 block text-sm text-ink-soft">{item.description}</span>
                  ) : null}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

// Cabeçalho fixo no topo: menu completo no computador e menu retrátil no celular.
export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);

  // Fecha o menu ao trocar de página.
  useEffect(() => {
    setOpen(false);
    setExpanded(null);
  }, [pathname]);

  // Fecha o menu com a tecla Esc.
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-sand-deep bg-ivory/90 backdrop-blur">
      <Container size="wide" className="flex h-16 items-center justify-between">
        <Logo />

        <nav aria-label="Principal" className="hidden items-center gap-6 xl:flex">
          {navigation.map((item) => {
            if (item.children) {
              return (
                <DesktopDropdown
                  key={item.label}
                  label={item.label}
                  items={visibleChildren(item)}
                  pathname={pathname}
                />
              );
            }
            if (!item.href) return null;
            const active = isActive(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "text-sm transition-colors",
                  active
                    ? "font-medium text-forest underline decoration-sage decoration-2 underline-offset-[10px]"
                    : "text-ink-soft hover:text-forest",
                )}
              >
                {item.shortLabel ?? item.label}
              </Link>
            );
          })}
        </nav>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full text-forest transition-colors hover:bg-sand xl:hidden"
          aria-expanded={open}
          aria-controls="menu-mobile"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          onClick={() => setOpen((value) => !value)}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="h-6 w-6"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          >
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </Container>

      {open ? (
        <nav
          id="menu-mobile"
          aria-label="Menu"
          className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-sand-deep bg-ivory xl:hidden"
        >
          <Container size="wide" className="py-2">
            <ul className="divide-y divide-sand-deep">
              {navigation.map((item) => {
                if (item.children) {
                  const children = visibleChildren(item);
                  if (children.length === 0) return null;
                  const groupOpen = expanded === item.label;
                  const groupActive = children.some((child) => isActive(pathname, child.href));
                  const groupId = `submenu-mobile-${item.label.toLowerCase()}`;
                  return (
                    <li key={item.label}>
                      <button
                        type="button"
                        aria-expanded={groupOpen}
                        aria-controls={groupId}
                        onClick={() => setExpanded(groupOpen ? null : item.label)}
                        className={cn(
                          "flex w-full items-center justify-between py-3.5 text-left text-base",
                          groupActive ? "font-medium text-forest" : "text-ink-soft",
                        )}
                      >
                        {item.label}
                        <Chevron open={groupOpen} />
                      </button>
                      <ul
                        id={groupId}
                        className={cn("mb-3 ml-3 border-l border-sage/40 pl-4", !groupOpen && "hidden")}
                      >
                        {children.map((child) => {
                          const childActive = isActive(pathname, child.href);
                          return (
                            <li key={child.href}>
                              <Link
                                href={child.href}
                                aria-current={childActive ? "page" : undefined}
                                onClick={() => setOpen(false)}
                                className={cn(
                                  "block py-3 text-base",
                                  childActive ? "font-medium text-forest" : "text-ink-soft",
                                )}
                              >
                                {child.label}
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    </li>
                  );
                }
                if (!item.href) return null;
                const active = isActive(pathname, item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      onClick={() => setOpen(false)}
                      className={cn(
                        "block py-3.5 text-base",
                        active ? "font-medium text-forest" : "text-ink-soft",
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </Container>
        </nav>
      ) : null}
    </header>
  );
}
