import type { ReactNode } from "react";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

type PageHeroProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  children?: ReactNode; // botões ou etiquetas abaixo do título
};

// Abertura padrão das páginas internas: fundo areia, título H1 e texto de apoio.
export function PageHero({ eyebrow, title, description, children }: PageHeroProps) {
  return (
    <Section tone="sand" size="lg">
      <SectionHeading
        as="h1"
        eyebrow={eyebrow}
        title={title}
        description={description}
        className="max-w-3xl"
      />
      {children ? <div className="mt-10 flex flex-wrap items-center gap-4">{children}</div> : null}
    </Section>
  );
}
