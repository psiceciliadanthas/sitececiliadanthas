import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { ProvisionalNote } from "@/components/sections/ProvisionalNote";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Card, CardText, CardTitle } from "@/components/ui/Card";
import { Section } from "@/components/ui/Section";
import { emailUrl, whatsappUrl } from "@/data/contact";
import { siteConfig } from "@/data/site";
import { hidePlaceholders } from "@/lib/placeholders";

export const metadata: Metadata = {
  title: "Contato",
  description: `Fale com ${siteConfig.name} sobre cursos, supervisões, a Pratika e a Semear Clínica Integrada, pelo WhatsApp, e-mail ou Instagram.`,
};

// Um formulário de contato poderá ser adicionado depois, em um bloco abaixo dos canais.
export default function ContatoPage() {
  const whatsapp = whatsappUrl();
  const email = emailUrl();
  const missing = !whatsapp || !email;

  const channels = [
    {
      title: "WhatsApp",
      text: "Converse diretamente por mensagem.",
      href: whatsapp,
      label: "Chamar no WhatsApp",
    },
    {
      title: "E-mail",
      text: "Envie sua mensagem por e-mail.",
      href: email,
      label: "Enviar e-mail",
    },
    {
      title: "Instagram",
      text: siteConfig.instagram.handle,
      href: siteConfig.instagram.url,
      label: "Abrir o Instagram",
    },
  ];

  // Na publicação, só aparecem os canais que já têm endereço.
  const visibleChannels = hidePlaceholders
    ? channels.filter((channel) => channel.href)
    : channels;

  return (
    <main>
      <PageHero
        eyebrow="Contato"
        title="Vamos conversar"
        description="Para cursos, supervisões, terapias, a Pratika ou parcerias, escolha o canal de sua preferência."
      />

      <Section tone="ivory">
        <ul className="grid gap-6 md:grid-cols-3">
          {visibleChannels.map((channel) => (
            <li key={channel.title}>
              <Card tone="ivory" className="flex h-full flex-col">
                <CardTitle as="h2">{channel.title}</CardTitle>
                <CardText>{channel.text}</CardText>
                <div className="mt-auto pt-6">
                  {channel.href ? (
                    <ButtonLink href={channel.href}>{channel.label}</ButtonLink>
                  ) : (
                    <Badge tone="sand">Em breve</Badge>
                  )}
                </div>
              </Card>
            </li>
          ))}
        </ul>

        {missing ? (
          <ProvisionalNote className="mt-10 max-w-2xl">
            O WhatsApp e o e-mail serão ativados quando você informar os dados
            em <code>src/data/contact.ts</code>.
          </ProvisionalNote>
        ) : null}
      </Section>
    </main>
  );
}
