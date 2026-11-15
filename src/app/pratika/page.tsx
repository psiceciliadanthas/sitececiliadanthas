import type { Metadata } from "next";
import { CtaBand } from "@/components/sections/CtaBand";
import { PlatformMock, ScreenIllustration } from "@/components/sections/PlatformMock";
import { ProvisionalNote } from "@/components/sections/ProvisionalNote";
import { SubscribeButton } from "@/components/sections/SubscribeButton";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Card, CardText, CardTitle } from "@/components/ui/Card";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { screens } from "@/data/pratika";

export const metadata: Metadata = {
  title: "Pratika",
  description:
    "Pratika: plataforma de recursos terapêuticos e educacionais para profissionais que trabalham com crianças e adolescentes.",
};

// 3. Público
const audience = [
  "Psicólogos",
  "Psicopedagogos",
  "Fonoaudiólogos",
  "Terapeutas ocupacionais",
  "Professores",
  "Profissionais ABA",
  "Equipes multiprofissionais",
];

// 4. Necessidades e como a Pratika ajuda
const needs = [
  {
    need: "Encontrar a atividade certa",
    help: "Recursos organizados por categorias de habilidades, para chegar mais rápido ao que o atendimento pede.",
  },
  {
    need: "Ter materiais prontos para usar",
    help: "Atividades, jogos terapêuticos e materiais de intervenção reunidos em um só lugar.",
  },
  {
    need: "Atender com recursos interativos",
    help: "O Modo Atendimento abre atividades na tela para usar com a criança durante o atendimento.",
  },
  {
    need: "Manter o planejamento organizado",
    help: "O Organizador de Intervenções reúne atividades por paciente, habilidades, objetivos, planejamento e histórico de utilização.",
  },
];

// 5. Categorias de recursos
const categories = [
  { name: "Atenção e foco", text: "Atividades e jogos para trabalhar atenção e foco." },
  { name: "Regulação emocional", text: "Recursos para trabalhar a regulação emocional." },
  { name: "Habilidades sociais", text: "Recursos para o desenvolvimento de habilidades sociais." },
  { name: "Linguagem e comunicação", text: "Atividades voltadas à linguagem e à comunicação." },
  { name: "Rotina e organização", text: "Recursos para apoiar a rotina e a organização." },
  { name: "ABA", text: "Materiais e atividades para profissionais que atuam com ABA." },
];

// 6. Benefícios (descrevem o que a plataforma foi pensada para oferecer)
const benefits = [
  {
    title: "Tudo em um só lugar",
    text: "Atividades, jogos terapêuticos, materiais de intervenção e ferramentas práticas reunidos.",
  },
  {
    title: "Pronta para o atendimento",
    text: "Atividades interativas na tela, para usar com a criança durante a sessão.",
  },
  {
    title: "Planejamento organizado",
    text: "Atividades, objetivos e histórico de utilização organizados por paciente.",
  },
  {
    title: "Em crescimento contínuo",
    text: "A proposta é adicionar novas atividades todos os meses.",
  },
  {
    title: "Para terapia e educação",
    text: "Pensada para psicólogos, psicopedagogos, fonoaudiólogos, terapeutas ocupacionais, professores e profissionais ABA.",
  },
  {
    title: "Experiência cuidadosa",
    text: "Interface pensada para ser intuitiva e funcionar bem em computador, tablet e celular.",
  },
];

export default function PratikaPage() {
  return (
    <main>
      {/* 1. Hero de apresentação */}
      <Section tone="forest" size="lg" className="overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-40 -left-32 h-[26rem] w-[26rem] rounded-full bg-sage/15"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-[22rem] w-[22rem] rounded-full border border-ivory/10"
        />

        <div className="relative grid items-center gap-14 md:grid-cols-[1.1fr_0.9fr] md:gap-16">
          <div>
            <Eyebrow tone="dark">Plataforma de recursos terapêuticos e educacionais</Eyebrow>
            <h1 className="mt-6">Pratika</h1>
            <p className="lead mt-8 max-w-xl text-sand">
              Atividades, jogos terapêuticos e ferramentas práticas para
              profissionais que trabalham com crianças e adolescentes.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <SubscribeButton />
              <ButtonLink href="#plataforma" variant="outlineLight" size="lg">
                Conhecer a plataforma
              </ButtonLink>
            </div>
          </div>

          <div>
            <PlatformMock chips={categories.slice(0, 4).map((category) => category.name)} />
            <p className="mt-4 text-center text-xs text-sand">
              Ilustração do conceito da plataforma
            </p>
          </div>
        </div>
      </Section>

      {/* 2. O que é a Pratika */}
      <Section tone="ivory" id="plataforma">
        <div className="grid gap-12 md:grid-cols-[1fr_1fr] md:gap-16">
          <div>
            <SectionHeading
              eyebrow="O que é a Pratika"
              title="Recursos práticos, reunidos para o seu atendimento"
            />
            <p className="lead mt-6 text-ink-soft">
              A Pratika reúne recursos terapêuticos e educacionais para
              profissionais que trabalham com crianças e adolescentes.
            </p>
            <p className="mt-4 text-ink-soft">
              A plataforma foi pensada para crescer continuamente, com novas
              atividades todos os meses.
            </p>
          </div>

          <ul className="divide-y divide-sand-deep border-y border-sand-deep">
            {[
              "Atividades",
              "Jogos terapêuticos",
              "Materiais de intervenção",
              "Ferramentas práticas",
            ].map((item, index) => (
              <li key={item} className="flex items-baseline gap-5 py-5">
                <span className="font-display text-2xl italic text-sage" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="font-display text-2xl">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* 3. Para quem foi desenvolvida */}
      <Section tone="sand" id="para-quem">
        <SectionHeading
          eyebrow="Para quem foi desenvolvida"
          title="Para quem cuida e educa crianças e adolescentes"
          description="Da clínica à sala de aula, a Pratika foi desenvolvida para profissionais de diferentes áreas."
        />
        <ul className="mt-12 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
          {audience.map((item) => (
            <li key={item} className="border-t border-forest/25 pt-4">
              <span className="font-display text-2xl">{item}</span>
            </li>
          ))}
        </ul>
      </Section>

      {/* 4. Problemas e necessidades */}
      <Section tone="ivory" id="necessidades">
        <SectionHeading
          eyebrow="Necessidades do dia a dia"
          title="O que a Pratika ajuda a resolver"
          description="Quatro necessidades comuns na rotina de quem atende e ensina."
        />
        <ul className="mt-12 grid gap-6 md:grid-cols-2">
          {needs.map((item) => (
            <li key={item.need}>
              <Card tone="sand" className="h-full">
                <p className="eyebrow text-sage-deep">Necessidade</p>
                <CardTitle className="mt-3">{item.need}</CardTitle>
                <p className="eyebrow mt-6 text-sage-deep">Como a Pratika ajuda</p>
                <CardText className="mt-2">{item.help}</CardText>
              </Card>
            </li>
          ))}
        </ul>
      </Section>

      {/* 5. Categorias de recursos */}
      <Section tone="sand" id="categorias">
        <SectionHeading
          eyebrow="Categorias de recursos"
          title="Recursos organizados por habilidade"
          description="Seis categorias para encontrar o recurso certo para cada objetivo."
        />
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category, index) => (
            <li key={category.name}>
              <Card tone="ivory" interactive className="h-full">
                <div className="flex items-center justify-between">
                  <span className="font-display text-3xl italic text-sage" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <Badge>Categoria</Badge>
                </div>
                <CardTitle className="mt-5">{category.name}</CardTitle>
                <CardText>{category.text}</CardText>
              </Card>
            </li>
          ))}
        </ul>
        <ProvisionalNote className="mt-10 max-w-2xl">
          As atividades de cada categoria serão apresentadas quando a
          biblioteca estiver disponível.
        </ProvisionalNote>
      </Section>

      {/* 6. Benefícios */}
      <Section tone="ivory" id="beneficios">
        <SectionHeading
          eyebrow="Benefícios"
          title="Pensada para facilitar o seu trabalho"
        />
        <ul className="mt-12 grid gap-x-10 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit) => (
            <li key={benefit.title} className="border-l-2 border-sage pl-5">
              <h3 className="text-2xl">{benefit.title}</h3>
              <p className="mt-2 text-ink-soft">{benefit.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      {/* 7. Apresentação visual dos materiais */}
      <Section tone="sand" id="materiais">
        <SectionHeading
          eyebrow="Apresentação visual"
          title="Veja como os materiais se organizam"
          description="Três áreas da plataforma, do acervo ao planejamento."
        />
        <ul className="mt-12 grid gap-8 md:grid-cols-3">
          {screens.map((screen) => (
            <li key={screen.kind}>
              {screen.src ? (
                <PhotoFrame
                  shape="landscape"
                  src={screen.src}
                  alt={screen.alt}
                  label={screen.title}
                  sizes="(min-width: 768px) 30vw, 90vw"
                />
              ) : (
                <ScreenIllustration kind={screen.kind} />
              )}
              <h3 className="mt-5 text-2xl">{screen.title}</h3>
              <p className="mt-2 text-ink-soft">{screen.description}</p>
              {!screen.src ? (
                <p className="mt-3 text-xs text-sage-deep">Ilustração do conceito</p>
              ) : null}
            </li>
          ))}
        </ul>
      </Section>

      {/* 8. Chamada para conhecer e assinar */}
      <CtaBand
        title="Conheça a Pratika"
        description="Uma plataforma pensada para levar mais prática ao seu atendimento. Fale comigo para saber mais."
      >
        <SubscribeButton />
        <ButtonLink href="/contato" variant="outlineLight" size="lg">
          Quero saber mais
        </ButtonLink>
      </CtaBand>
    </main>
  );
}
