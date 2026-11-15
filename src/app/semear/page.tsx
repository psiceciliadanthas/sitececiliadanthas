import type { Metadata } from "next";
import { ProfileField } from "@/components/sections/ProfileField";
import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { emailUrl, whatsappUrl } from "@/data/contact";
import {
  photos,
  practicalFields,
  purposeFields,
  services,
  teamFields,
} from "@/data/semear";
import { hidePlaceholders, showFields } from "@/lib/placeholders";

export const metadata: Metadata = {
  title: "Semear Clínica Integrada",
  description:
    "Clínica multidisciplinar para crianças, adolescentes e adultos: psicologia, fonoaudiologia, psicopedagogia, nutrição, ABA e grupos de habilidades.",
};

// Pontos da proposta multidisciplinar (apenas fatos confirmados).
const multidisciplinary = [
  {
    title: "Áreas reunidas",
    text: "Psicologia, fonoaudiologia, psicopedagogia, nutrição, ABA e grupos na mesma clínica.",
  },
  {
    title: "Olhar integrado",
    text: "Diferentes especialidades que compartilham o cuidado com cada pessoa.",
  },
  {
    title: "Todas as idades",
    text: "Atendimento para crianças, adolescentes e adultos.",
  },
];

export default function SemearPage() {
  // WhatsApp, se estiver configurado; caso contrário, a página de contato.
  const contactHref = whatsappUrl() ?? "/contato";
  const email = emailUrl();

  return (
    <main>
      {/* 1. Apresentação da Semear */}
      <Section tone="ivory" size="lg" className="overflow-hidden">
        <div className="grid items-center gap-16 md:grid-cols-[1fr_1fr] md:gap-16">
          <div>
            <Eyebrow>Clínica multidisciplinar</Eyebrow>
            <h1 className="mt-6">
              Semear
              <span className="block italic text-sage-deep">Clínica Integrada</span>
            </h1>
            <p className="lead mt-8 max-w-xl text-ink-soft">
              Um lugar de cuidado para crianças, adolescentes e adultos,
              reunindo diferentes áreas em um só acolhimento.
            </p>
            <p className="mt-5 max-w-xl text-ink-soft">
              A Semear atende nas áreas de psicologia, fonoaudiologia,
              psicopedagogia, nutrição, ABA e grupos de desenvolvimento de
              habilidades.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <ButtonLink href={contactHref} size="lg">
                Entrar em contato
              </ButtonLink>
              <ButtonLink href="#servicos" variant="outline" size="lg">
                Conhecer os serviços
              </ButtonLink>
            </div>
          </div>

          {/* Composição de duas fotos: ambiente (horizontal) + detalhe (vertical) */}
          <div className="relative mb-10 md:mb-0">
            <PhotoFrame
              shape="landscape"
              src={photos.hero.src}
              alt={photos.hero.alt}
              label={photos.hero.label}
              priority
              sizes="(min-width: 768px) 45vw, 90vw"
            />
            <div className="absolute -bottom-10 -left-3 w-[36%] rounded-card ring-4 ring-ivory sm:-left-6">
              <PhotoFrame
                shape="portrait"
                src={photos.detail.src}
                alt={photos.detail.alt}
                label={photos.detail.label}
                sizes="(min-width: 768px) 16vw, 32vw"
              />
            </div>
          </div>
        </div>
      </Section>

      {/* 2. Propósito e visão de cuidado */}
      <Section tone="sand" id="proposito">
        <div className="grid items-center gap-12 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
          <PhotoFrame
            shape="portrait"
            src={photos.purpose.src}
            alt={photos.purpose.alt}
            label={photos.purpose.label}
            className="mx-auto w-full max-w-sm md:max-w-none"
          />
          <div>
            <SectionHeading
              eyebrow="Propósito e visão de cuidado"
              title="Cuidar de cada pessoa, junto com a família"
            />
            <p className="lead mt-6 text-ink-soft">
              A Semear reúne, em um só lugar, diferentes olhares sobre o
              desenvolvimento e o bem-estar de crianças, adolescentes e
              adultos.
            </p>
            <p className="mt-4 text-ink-soft">
              Aqui, as famílias são acolhidas com atenção, clareza e respeito.
            </p>
            <div className="mt-8 space-y-4">
              {purposeFields.map((field) => (
                <ProfileField key={field.label} {...field} />
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* 3 a 8. Serviços */}
      <Section tone="ivory" id="servicos">
        <SectionHeading
          eyebrow="Áreas de cuidado"
          title="Como podemos cuidar"
          description="A Semear atende crianças, adolescentes e adultos nas áreas abaixo."
        />
        <ol className="mt-12">
          {services.map((service, index) => (
            <li
              key={service.title}
              className="grid gap-4 border-t border-forest/25 py-8 md:grid-cols-[0.45fr_0.55fr] md:gap-12 md:py-10"
            >
              <div className="flex items-baseline gap-4">
                <span className="font-display text-3xl italic text-sage" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3>{service.title}</h3>
              </div>
              <div>
                <p className="text-ink-soft">{service.text}</p>
                {service.details ? (
                  <p className="mt-3 text-ink-soft">{service.details}</p>
                ) : null}
              </div>
            </li>
          ))}
        </ol>
      </Section>

      {/* 9. Proposta multidisciplinar */}
      <Section tone="forest" id="multidisciplinar">
        <SectionHeading
          tone="dark"
          eyebrow="Proposta multidisciplinar"
          title="Várias áreas, um mesmo cuidado"
          description="Quando as especialidades estão reunidas, a família encontra o cuidado em um só lugar."
        />
        <ul className="mt-12 grid gap-4 md:grid-cols-3">
          {multidisciplinary.map((item) => (
            <li key={item.title} className="rounded-card border border-ivory/20 p-6 sm:p-8">
              <h3 className="text-2xl">{item.title}</h3>
              <p className="mt-3 text-sand">{item.text}</p>
            </li>
          ))}
        </ul>

        {showFields(teamFields) ? (
          <div
            className={
              photos.team.src || !hidePlaceholders
                ? "mt-14 grid items-center gap-10 md:grid-cols-2 md:gap-16"
                : "mx-auto mt-14 max-w-2xl"
            }
          >
            {photos.team.src || !hidePlaceholders ? (
              <PhotoFrame
                shape="landscape"
                src={photos.team.src}
                alt={photos.team.alt}
                label={photos.team.label}
              />
            ) : null}
            <div className="space-y-4">
              {teamFields.map((field) => (
                <ProfileField key={field.label} tone="dark" {...field} />
              ))}
            </div>
          </div>
        ) : photos.team.src ? (
          <PhotoFrame
            shape="landscape"
            src={photos.team.src}
            alt={photos.team.alt}
            label={photos.team.label}
            className="mx-auto mt-14 max-w-3xl"
          />
        ) : null}
      </Section>

      {/* 10. Chamada para contato */}
      <Section tone="sand" id="contato">
        <SectionHeading
          eyebrow="Fale com a Semear"
          title="Vamos conversar sobre o cuidado da sua família?"
          description="Entre em contato para saber mais sobre os atendimentos."
        />
        {showFields(practicalFields) ? (
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {practicalFields.map((field) => (
              <ProfileField key={field.label} {...field} />
            ))}
          </div>
        ) : null}
        <div className="mt-12 flex flex-wrap items-center gap-4">
          <ButtonLink href={contactHref} size="lg">
            Entrar em contato
          </ButtonLink>
          {email ? (
            <ButtonLink href={email} variant="outline" size="lg">
              Enviar e-mail
            </ButtonLink>
          ) : null}
          <ButtonLink href="/terapias" variant="ghost" size="lg">
            Conhecer as terapias
          </ButtonLink>
        </div>
      </Section>
    </main>
  );
}
