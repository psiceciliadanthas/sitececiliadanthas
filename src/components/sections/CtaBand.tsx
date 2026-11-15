import type { ReactNode } from "react";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

type CtaBandProps = {
  title: string;
  description?: string;
  children: ReactNode; // botões
};

// Faixa de chamada para ação em verde profundo, para fechar as páginas.
export function CtaBand({ title, description, children }: CtaBandProps) {
  return (
    <Section tone="forest" size="md">
      <SectionHeading tone="dark" title={title} description={description} />
      <div className="mt-10 flex flex-wrap items-center gap-4">{children}</div>
    </Section>
  );
}
