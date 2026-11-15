import type { Metadata } from "next";
import { CtaBand } from "@/components/sections/CtaBand";
import { ProfileField } from "@/components/sections/ProfileField";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Card, CardText, CardTitle } from "@/components/ui/Card";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  atuacao,
  empreendedora,
  formacaoProfissionais,
  photos,
  trajetoria,
  visao,
} from "@/data/quem-sou";
import { siteConfig } from "@/data/site";
import { showFields } from "@/lib/placeholders";

export const metadata: Metadata = {
  title: "Quem sou",
  description: `Conheça ${siteConfig.name}: psicologia, desenvolvimento infantil, formação de profissionais e projetos como a Pratika e a Semear.`,
};

// Os dois projetos apresentados na seção de atuação empreendedora.
const projects = [
  {
    badge: "Clínica",
    title: "Semear Clínica Integrada",
    text: "Minha clínica multidisciplinar, que atende crianças, adolescentes e adultos nas áreas de psicologia, nutrição, fonoaudiologia, psicopedagogia, grupos e outras.",
    href: "/semear",
    label: "Conhecer a Semear",
  },
  {
    badge: "Plataforma",
    title: "Pratika",
    text: "Plataforma de recursos terapêuticos e educacionais para profissionais de terapia e educação, com atividades, jogos e ferramentas práticas.",
    href: "/pratika",
    label: "Conhecer a Pratika",
  },
];

// Caminhos para quem quer aprender comigo.
const learning = [
  {
    title: "Cursos e formações",
    text: "Cursos e formações para profissionais.",
    href: "/cursos",
    label: "Ver cursos",
  },
  {
    title: "Supervisões",
    text: "Acompanhamento para aprofundar a prática.",
    href: "/supervisoes",
    label: "Ver supervisões",
  },
  {
    title: "Conteúdos",
    text: "Aulas no YouTube e materiais em PDF.",
    href: "/conteudos",
    label: "Ver conteúdos",
  },
];

export default function QuemSouPage() {
  return (
    <main>
      {/* 1. Apresentação principal */}
      <Section tone="ivory" size="lg" className="overflow-hidden">
        <div className="grid items-center gap-14 md:grid-cols-[1.15fr_0.85fr] md:gap-16">
          <div>
            <Eyebrow>Quem sou</Eyebrow>
            <h1 className="mt-6">{siteConfig.name}</h1>
            <p className="lead mt-8 max-w-xl text-ink-soft">
              Psicologia, desenvolvimento infantil e formação de profissionais,
              reunidos em um mesmo propósito: transformar conhecimento em
              práticas que fazem a diferença.
            </p>
            <p className="mt-5 max-w-xl text-ink-soft">
              Esta página apresenta quem está por trás da marca: a forma de
              pensar, de trabalhar e os projetos que nascem desse cuidado.
            </p>

            <ul className="mt-8 flex flex-wrap gap-2.5">
              {siteConfig.expertise.map((area) => (
                <li key={area}>
                  <Badge>{area}</Badge>
                </li>
              ))}
            </ul>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <ButtonLink href="#projetos" size="lg">
                Conheça meus projetos
              </ButtonLink>
              <ButtonLink href="/contato" variant="outline" size="lg">
                Fale comigo
              </ButtonLink>
            </div>
          </div>

          {/* Retrato em arco, com contorno deslocado como assinatura visual */}
          <div className="relative mx-auto w-full max-w-sm md:max-w-none">
            <div
              aria-hidden="true"
              className="absolute inset-0 translate-x-3 translate-y-3 rounded-t-[999px] rounded-b-card border border-sage/50 sm:translate-x-4 sm:translate-y-4"
            />
            <PhotoFrame
              shape="arch"
              src={photos.hero.src}
              alt={photos.hero.alt}
              label={photos.hero.label}
              priority
              sizes="(min-width: 768px) 38vw, 90vw"
              className="relative"
            />
          </div>
        </div>
      </Section>

      {/* 2. Minha trajetória profissional */}
      {/* Na publicação, a seção só aparece quando houver informações preenchidas. */}
      {showFields(trajetoria) ? (
        <Section tone="sand" id="trajetoria">
          <div className="grid gap-12 md:grid-cols-[0.9fr_1.1fr] md:gap-16">
            <SectionHeading
              eyebrow="Trajetória profissional"
              title="O percurso que sustenta o meu trabalho"
              description="Formação, especializações e experiências, apresentadas com clareza e sem exageros."
            />
            <div className="space-y-4">
              {trajetoria.map((field) => (
                <ProfileField key={field.label} {...field} />
              ))}
            </div>
          </div>
        </Section>
      ) : null}

      {/* 3. Psicologia e desenvolvimento infantil */}
      <Section tone="ivory" id="atuacao">
        <div className="grid items-center gap-12 md:grid-cols-2 md:gap-16">
          <PhotoFrame
            shape="landscape"
            src={photos.atuacao.src}
            alt={photos.atuacao.alt}
            label={photos.atuacao.label}
            className="order-last md:order-first"
          />
          <div>
            <SectionHeading
              eyebrow="Atuação"
              title="Psicologia e desenvolvimento infantil"
            />
            <p className="lead mt-6 text-ink-soft">
              O desenvolvimento infantil é o centro da minha atuação. É a
              partir dele que a psicologia ganha sentido no meu trabalho.
            </p>
            <p className="mt-4 text-ink-soft">
              Atuo na interface entre psicologia, educação e recursos
              terapêuticos, com a convicção de que o conhecimento só
              transforma quando chega à prática.
            </p>
            <div className="mt-8 space-y-4">
              {atuacao.map((field) => (
                <ProfileField key={field.label} {...field} />
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* 4. Formação de profissionais */}
      <Section tone="forest" id="formacao">
        <div className="grid gap-12 md:grid-cols-[1fr_1fr] md:gap-16">
          <div>
            <SectionHeading
              tone="dark"
              eyebrow="Formação de profissionais"
              title="Formar profissionais é multiplicar cuidado"
              description="Compartilhar conhecimento com quem atua na área é uma extensão natural do meu trabalho. Cursos, formações e supervisões nascem desse mesmo desejo."
            />
            <div className="mt-8 space-y-4">
              {formacaoProfissionais.map((field) => (
                <ProfileField key={field.label} tone="dark" {...field} />
              ))}
            </div>
          </div>

          <ul className="space-y-4">
            {learning.map((item) => (
              <li key={item.title}>
                <Card
                  tone="ivory"
                  padding="sm"
                  className="flex flex-col items-start gap-4 lg:flex-row lg:items-center lg:justify-between"
                >
                  <div>
                    <CardTitle>{item.title}</CardTitle>
                    <CardText className="mt-1 text-sm">{item.text}</CardText>
                  </div>
                  <ButtonLink href={item.href} variant="outline" className="shrink-0">
                    {item.label}
                  </ButtonLink>
                </Card>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* 5. Recursos terapêuticos e intervenções */}
      <Section tone="ivory" id="visao" containerSize="narrow">
        <SectionHeading
          eyebrow="Minha visão"
          title="Recursos terapêuticos e intervenções"
          align="center"
        />
        <p className="quote-display mt-10 text-center text-sage-deep">
          {`“${siteConfig.tagline}”`}
        </p>
        <p className="mt-10 text-center text-ink-soft">
          Recursos terapêuticos são pontes entre o conhecimento e o
          atendimento. Esse olhar está presente na Pratika: atividades, jogos
          terapêuticos, materiais de intervenção e ferramentas práticas para
          profissionais.
        </p>
        <div className="mt-8 space-y-4">
          {visao.map((field) => (
            <ProfileField key={field.label} {...field} />
          ))}
        </div>
        <div className="mt-8 text-center">
          <ButtonLink href="/pratika" variant="outline">
            Conhecer a Pratika
          </ButtonLink>
        </div>
      </Section>

      {/* 6. Atuação empreendedora */}
      <Section tone="sand" id="projetos">
        <SectionHeading
          eyebrow="Atuação empreendedora"
          title="Empreender para cuidar melhor"
          description="Dois projetos traduzem esse propósito em prática."
        />
        <ul className="mt-12 grid gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <li key={project.title}>
              <Card tone="ivory" interactive className="flex h-full flex-col">
                <Badge>{project.badge}</Badge>
                <CardTitle className="mt-5">{project.title}</CardTitle>
                <CardText>{project.text}</CardText>
                <div className="mt-auto pt-6">
                  <ButtonLink href={project.href} variant="secondary">
                    {project.label}
                  </ButtonLink>
                </div>
              </Card>
            </li>
          ))}
        </ul>

        {showFields(empreendedora) ? (
          <div className="mt-12 grid items-center gap-10 md:grid-cols-2 md:gap-16">
            <div className="space-y-4">
              {empreendedora.map((field) => (
                <ProfileField key={field.label} {...field} />
              ))}
            </div>
            <PhotoFrame
              shape="landscape"
              src={photos.empreendedora.src}
              alt={photos.empreendedora.alt}
              label={photos.empreendedora.label}
            />
          </div>
        ) : photos.empreendedora.src ? (
          <PhotoFrame
            shape="landscape"
            src={photos.empreendedora.src}
            alt={photos.empreendedora.alt}
            label={photos.empreendedora.label}
            className="mx-auto mt-12 max-w-3xl"
          />
        ) : null}
      </Section>

      {/* 7. Chamada final */}
      <CtaBand
        title="Conheça meus projetos e formações"
        description="Cursos, supervisões, a Pratika e a Semear reúnem o que construo para o desenvolvimento infantil."
      >
        <ButtonLink href="/cursos" variant="light" size="lg">
          Cursos e formações
        </ButtonLink>
        <ButtonLink href="/pratika" variant="outlineLight" size="lg">
          Pratika
        </ButtonLink>
        <ButtonLink href="/semear" variant="outlineLight" size="lg">
          Semear Clínica
        </ButtonLink>
      </CtaBand>
    </main>
  );
}
