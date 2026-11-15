import { CtaBand } from "@/components/sections/CtaBand";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Card, CardText, CardTitle } from "@/components/ui/Card";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { photo } from "@/data/home";
import { pillars } from "@/data/pillars";
import { siteConfig } from "@/data/site";
import { hidePlaceholders } from "@/lib/placeholders";

// Destaques da página inicial. Edite aqui os textos e destinos.
const highlights = [
  {
    badge: "Formação",
    title: "Cursos e formações",
    text: "Cursos e formações para profissionais que atuam com desenvolvimento infantil.",
    href: "/cursos",
    label: "Ver cursos",
  },
  {
    badge: "Plataforma",
    title: "Pratika",
    text: "Atividades, jogos terapêuticos e ferramentas práticas, com o Modo Atendimento e o Organizador de Intervenções.",
    href: "/pratika",
    label: "Conhecer a Pratika",
  },
  {
    badge: "Conteúdo",
    title: "Aulas e materiais",
    text: "Aulas no YouTube e materiais em PDF para baixar.",
    href: "/conteudos",
    label: "Ver conteúdos",
  },
];

export default function HomePage() {
  // Sem foto e com o modo de publicação ligado, a apresentação fica só com texto.
  const hasPhoto = Boolean(photo.src) || !hidePlaceholders;

  return (
    <main>
      {/* Apresentação */}
      <Section
        tone="ivory"
        size="lg"
        className="flex min-h-[calc(100vh-4rem)] items-center overflow-hidden"
      >
        {/* Forma decorativa suave */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 -top-40 h-[30rem] w-[30rem] rounded-full bg-sand"
        />

        <div
          className={
            hasPhoto
              ? "relative grid w-full items-center gap-14 md:grid-cols-[1.15fr_0.85fr] md:gap-12 lg:gap-20"
              : "relative"
          }
        >
          <div className="max-w-3xl">
            <Eyebrow>Psicologia · Desenvolvimento infantil</Eyebrow>
            <h1 className="mt-6">{siteConfig.name}</h1>
            <p className="quote-display mt-8 max-w-2xl text-ink-soft">
              {`“${siteConfig.tagline}”`}
            </p>

            <div className="mt-10 flex flex-wrap gap-2.5">
              {siteConfig.expertise.map((area) => (
                <Badge key={area}>{area}</Badge>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <ButtonLink href="/cursos" size="lg">
                Cursos e formações
              </ButtonLink>
              <ButtonLink href="/pratika" variant="outline" size="lg">
                Conheça a Pratika
              </ButtonLink>
              <ButtonLink href="/contato" variant="ghost" size="lg">
                Fale comigo
              </ButtonLink>
            </div>
          </div>

          {hasPhoto ? (
            <div className="relative mx-auto w-full max-w-xs sm:max-w-sm md:max-w-none">
              <div
                aria-hidden="true"
                className="absolute inset-0 translate-x-3 translate-y-3 rounded-t-[999px] rounded-b-card bg-sage-mist sm:translate-x-4 sm:translate-y-4"
              />
              <PhotoFrame
                shape="arch"
                src={photo.src}
                alt={photo.alt}
                label={photo.label}
                priority
                sizes="(min-width: 768px) 40vw, 80vw"
                className="relative"
              />
            </div>
          ) : null}
        </div>
      </Section>

      {/* Pilares de atuação */}
      <Section tone="sand" id="pilares">
        <SectionHeading
          eyebrow="Pilares de atuação"
          title="Quatro frentes, um mesmo propósito"
          description="Da prática clínica à formação de profissionais, tudo parte do mesmo cuidado com o desenvolvimento infantil."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {pillars.map((pillar) => (
            <Card key={pillar.number} tone="ivory" className="flex flex-col">
              <p className="font-display text-3xl italic text-sage" aria-hidden="true">
                {pillar.number}
              </p>
              <CardTitle className="mt-4">{pillar.title}</CardTitle>
              <CardText>{pillar.description}</CardText>
              <div className="mt-auto pt-6">
                <ButtonLink href={pillar.href} variant="outline">
                  {pillar.linkLabel}
                </ButtonLink>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      {/* Destaques */}
      <Section tone="ivory" id="destaques">
        <SectionHeading
          eyebrow="Destaques"
          title="Por onde começar"
          description="Três caminhos para conhecer o trabalho."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {highlights.map((item) => (
            <Card key={item.title} tone="ivory" interactive className="flex flex-col">
              <Badge>{item.badge}</Badge>
              <CardTitle className="mt-5">{item.title}</CardTitle>
              <CardText>{item.text}</CardText>
              <div className="mt-auto pt-6">
                <ButtonLink href={item.href} variant="secondary">
                  {item.label}
                </ButtonLink>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      {/* Quem sou (prévia) */}
      <Section tone="sand">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <SectionHeading
            eyebrow="Quem sou"
            title="A profissional por trás da marca"
            description="Conheça a trajetória, a forma de trabalhar e o que move esse projeto."
          />
          <div>
            <p className="text-ink-soft">
              Psicologia, desenvolvimento infantil e formação de profissionais,
              reunidos em um mesmo propósito: transformar conhecimento em
              práticas que fazem a diferença.
            </p>
            <div className="mt-6">
              <ButtonLink href="/quem-sou" variant="outline">
                Conheça a trajetória
              </ButtonLink>
            </div>
          </div>
        </div>
      </Section>

      {/* Chamada final */}
      <CtaBand
        title="Vamos conversar?"
        description="Para cursos, supervisões, terapias ou parcerias, entre em contato."
      >
        <ButtonLink href="/contato" variant="light" size="lg">
          Falar comigo
        </ButtonLink>
        <ButtonLink href="/terapias" variant="outlineLight" size="lg">
          Conhecer as terapias
        </ButtonLink>
      </CtaBand>
    </main>
  );
}
