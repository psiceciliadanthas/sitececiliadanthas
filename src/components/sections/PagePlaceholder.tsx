import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

type PagePlaceholderProps = {
  title: string;
  description: string;
};

// Estrutura provisória das páginas. Cada página será substituída pelo
// conteúdo definitivo nas próximas etapas.
export function PagePlaceholder({ title, description }: PagePlaceholderProps) {
  return (
    <main>
      <Section tone="ivory" size="lg">
        <SectionHeading as="h1" title={title} description={description} />
        <Card tone="sand" className="mt-12 max-w-2xl">
          <Badge>Em preparação</Badge>
          <p className="mt-4">
            O conteúdo desta página será desenvolvido nas próximas etapas.
          </p>
        </Card>
      </Section>
    </main>
  );
}
