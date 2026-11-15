import type { Metadata } from "next";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { ProvisionalNote } from "@/components/sections/ProvisionalNote";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Card, CardText, CardTitle } from "@/components/ui/Card";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { hidePlaceholders } from "@/lib/placeholders";

export const metadata: Metadata = {
  title: "Terapias",
  description:
    "Semear Clínica Integrada: clínica multidisciplinar para crianças, adolescentes e adultos.",
};

const publics = [
  { title: "Crianças", text: "Atendimento voltado ao desenvolvimento infantil." },
  { title: "Adolescentes", text: "Acompanhamento na fase da adolescência." },
  { title: "Adultos", text: "Atendimento para o público adulto." },
];

const areas = [
  "Psicologia",
  "Nutrição",
  "Fonoaudiologia",
  "Psicopedagogia",
  "Grupos",
  "Outras áreas",
];

export default function TerapiasPage() {
  return (
    <main>
      <PageHero
        eyebrow="Semear Clínica Integrada"
        title="Terapias"
        description="Clínica multidisciplinar que atende crianças, adolescentes e adultos nas áreas de psicologia, nutrição, fonoaudiologia, psicopedagogia, grupos e outras."
      >
        <ButtonLink href="/contato" size="lg">
          Agendar conversa
        </ButtonLink>
      </PageHero>

      {/* Quem atendemos */}
      <Section tone="ivory">
        <SectionHeading eyebrow="Quem atendemos" title="Cuidado para cada fase" />
        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {publics.map((item) => (
            <li key={item.title}>
              <Card tone="ivory" className="h-full">
                <CardTitle>{item.title}</CardTitle>
                <CardText>{item.text}</CardText>
              </Card>
            </li>
          ))}
        </ul>
      </Section>

      {/* Áreas */}
      <Section tone="sand">
        <SectionHeading
          eyebrow="Áreas de atendimento"
          title="Uma equipe, várias especialidades"
          description="O cuidado integrado reúne diferentes olhares em um só lugar."
        />
        <ul className="mt-10 flex flex-wrap gap-2.5">
          {areas.map((area) => (
            <li key={area}>
              <Badge tone="sand" className="bg-ivory px-5 py-2 text-sm">
                {area}
              </Badge>
            </li>
          ))}
        </ul>
      </Section>

      {/* Informações práticas: só em modo de revisão, até serem preenchidas */}
      {!hidePlaceholders ? (
        <Section tone="ivory">
          <SectionHeading eyebrow="Informações práticas" title="Como ser atendido" />
          <ProvisionalNote className="mt-8 max-w-2xl">
            Endereço, equipe, horários e forma de agendamento serão incluídos
            com as informações que você fornecer.
          </ProvisionalNote>
        </Section>
      ) : null}

      <CtaBand
        title="Quer conhecer a Semear?"
        description="Fale com a equipe para tirar dúvidas e agendar."
      >
        <ButtonLink href="/contato" variant="light" size="lg">
          Entrar em contato
        </ButtonLink>
      </CtaBand>
    </main>
  );
}
