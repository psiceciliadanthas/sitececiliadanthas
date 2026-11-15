import type { Metadata } from "next";
import { CtaBand } from "@/components/sections/CtaBand";
import { ProfileField } from "@/components/sections/ProfileField";
import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { emailUrl, whatsappUrl } from "@/data/contact";
import { siteConfig } from "@/data/site";
import {
  approachFields,
  audienceFields,
  commercialFields,
  contactSteps,
  photo,
  topicFields,
  topics,
} from "@/data/supervisoes";
import { showFields } from "@/lib/placeholders";

export const metadata: Metadata = {
  title: "Supervisões",
  description: `Supervisões com ${siteConfig.name}: acompanhamento e desenvolvimento profissional para quem atua com crianças e adolescentes.`,
};

export default function SupervisoesPage() {
  // WhatsApp, se estiver configurado; caso contrário, a página de contato.
  const requestHref = whatsappUrl() ?? "/contato";
  const email = emailUrl();

  return (
    <main>
      {/* 1. Apresentação principal */}
      <Section tone="ivory" size="lg" className="overflow-hidden">
        <div className="grid items-center gap-14 md:grid-cols-[1.1fr_0.9fr] md:gap-16">
          <div>
            <Eyebrow>Acompanhamento e desenvolvimento profissional</Eyebrow>
            <h1 className="mt-6">Supervisões</h1>
            <p className="lead mt-8 max-w-xl text-ink-soft">
              Um espaço de acompanhamento para profissionais que atuam com
              crianças e adolescentes e querem aprofundar a prática com mais
              segurança.
            </p>
            <p className="mt-5 max-w-xl text-ink-soft">
              Uma proposta para aproximar a teoria do dia a dia do
              atendimento.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <ButtonLink href={requestHref} size="lg">
                Solicitar informações
              </ButtonLink>
              <ButtonLink href="#abordagem" variant="outline" size="lg">
                Conhecer a abordagem
              </ButtonLink>
            </div>
          </div>

          {/* Retrato com bloco de areia deslocado e legenda sobreposta */}
          <div className="relative mx-auto w-full max-w-sm md:max-w-none">
            <div
              aria-hidden="true"
              className="absolute inset-0 -translate-x-3 translate-y-3 rounded-card bg-sand sm:-translate-x-4 sm:translate-y-4"
            />
            <PhotoFrame
              shape="portrait"
              src={photo.src}
              alt={photo.alt}
              label={photo.label}
              priority
              sizes="(min-width: 768px) 38vw, 90vw"
              className="relative"
            />
            <div className="relative mt-4 rounded-card bg-forest px-5 py-4 text-ivory md:absolute md:-bottom-6 md:-right-4 md:mt-0 md:max-w-[15rem]">
              <p className="eyebrow text-sand">Supervisão</p>
              <p className="mt-1 font-display text-xl leading-snug">
                {siteConfig.name}
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* 2. Para quem são as supervisões */}
      <Section tone="sand" id="para-quem">
        <div className="grid gap-12 md:grid-cols-[0.9fr_1.1fr] md:gap-16">
          <SectionHeading
            eyebrow="Para quem são"
            title="Para quem atua com crianças e adolescentes e deseja aprofundar a prática"
            description="As supervisões são um espaço de acompanhamento para profissionais que buscam desenvolvimento e mais segurança na atuação."
          />
          <div className="space-y-4">
            {audienceFields.map((field) => (
              <ProfileField key={field.label} {...field} />
            ))}
          </div>
        </div>
      </Section>

      {/* 3. Temas e áreas de discussão */}
      <Section tone="ivory" id="temas">
        <SectionHeading
          eyebrow="Temas e áreas de discussão"
          title="Do que podemos conversar"
          description="As áreas que orientam o meu trabalho são também os pontos de partida do acompanhamento."
        />
        <ol className="mt-12 grid gap-x-12 gap-y-10 md:grid-cols-2">
          {topics.map((topic, index) => (
            <li key={topic.title} className="border-t border-forest/25 pt-6">
              <p className="font-display text-3xl italic text-sage" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-3">{topic.title}</h3>
              <p className="mt-3 text-ink-soft">{topic.text}</p>
            </li>
          ))}
        </ol>
        <div className="mt-10 max-w-2xl space-y-4">
          {topicFields.map((field) => (
            <ProfileField key={field.label} {...field} />
          ))}
        </div>
      </Section>

      {/* 4. Minha abordagem de trabalho */}
      <Section tone="forest" id="abordagem" containerSize="narrow">
        <SectionHeading
          tone="dark"
          eyebrow="Minha abordagem"
          title="Conhecimento que chega à prática"
          align="center"
        />
        <p className="quote-display mt-10 text-center text-sand">
          {`“${siteConfig.tagline}”`}
        </p>
        <div className="mt-12 space-y-4">
          {approachFields.map((field) => (
            <ProfileField key={field.label} tone="dark" {...field} />
          ))}
        </div>
      </Section>

      {/* 5. Como funciona o contato */}
      <Section tone="sand" id="contato">
        <SectionHeading
          eyebrow="Como solicitar informações"
          title="Um primeiro passo simples"
          description="Para conhecer as condições das supervisões, o caminho é direto."
        />
        <ol className="mt-12 grid gap-6 md:grid-cols-3">
          {contactSteps.map((step, index) => (
            <li key={step.title} className="rounded-card bg-ivory p-6 shadow-soft sm:p-8">
              <p className="font-display text-3xl italic text-sage" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-4 text-2xl">{step.title}</h3>
              <p className="mt-3 text-ink-soft">{step.text}</p>
            </li>
          ))}
        </ol>

        {showFields(commercialFields) ? (
          <div className="mt-16">
            <Eyebrow>Informações comerciais</Eyebrow>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {commercialFields.map((field) => (
                <ProfileField key={field.label} {...field} />
              ))}
            </div>
          </div>
        ) : null}

        <div className="mt-12 flex flex-wrap items-center gap-4">
          <ButtonLink href={requestHref} size="lg">
            Solicitar informações
          </ButtonLink>
          {email ? (
            <ButtonLink href={email} variant="outline" size="lg">
              Enviar e-mail
            </ButtonLink>
          ) : null}
        </div>
      </Section>

      {/* 6. Chamada para conversar */}
      <CtaBand
        title="Vamos conversar sobre o seu desenvolvimento profissional?"
        description="Conte o que você busca e receba as informações sobre as supervisões."
      >
        <ButtonLink href={requestHref} variant="light" size="lg">
          Solicitar informações
        </ButtonLink>
        <ButtonLink href="/cursos" variant="outlineLight" size="lg">
          Conhecer as formações
        </ButtonLink>
      </CtaBand>
    </main>
  );
}
