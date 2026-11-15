import type { Metadata } from "next";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink, buttonStyles } from "@/components/ui/Button";
import { Card, CardText, CardTitle } from "@/components/ui/Card";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { type ContentItem, contents, getContentUrl } from "@/data/contents";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Conteúdos",
  description:
    "Aulas no YouTube e materiais em PDF para baixar, sobre desenvolvimento infantil e prática profissional.",
};

// Só entram na página os itens que têm um link válido.
const available = contents.filter((item) => getContentUrl(item));
const videos = available.filter((item) => item.kind === "video");
const pdfs = available.filter((item) => item.kind === "pdf");

function ContentCard({ item }: { item: ContentItem }) {
  const url = getContentUrl(item) as string;
  const isVideo = item.kind === "video";

  return (
    <Card tone="ivory" className="flex h-full flex-col">
      <Badge>{isVideo ? "Vídeo" : "PDF"}</Badge>
      <CardTitle className="mt-5">{item.title}</CardTitle>
      <CardText>{item.description}</CardText>
      <div className="mt-auto pt-6">
        {isVideo ? (
          <ButtonLink href={url}>Assistir no YouTube</ButtonLink>
        ) : (
          <a
            href={url}
            className={buttonStyles()}
            target="_blank"
            rel="noopener noreferrer"
          >
            Baixar PDF
          </a>
        )}
      </div>
    </Card>
  );
}

function EmptyState({ text }: { text: string }) {
  return (
    <Card tone="sand" className="mt-10 max-w-2xl">
      <Badge tone="sand">Em breve</Badge>
      <p className="mt-4 text-ink-soft">{text}</p>
    </Card>
  );
}

export default function ConteudosPage() {
  return (
    <main>
      <PageHero
        eyebrow="Conteúdos"
        title="Conteúdos"
        description="Aulas no YouTube e materiais em PDF para aprender, aplicar e compartilhar."
      />

      <Section tone="ivory" id="aulas">
        <SectionHeading eyebrow="Vídeos" title="Aulas no YouTube" />
        {videos.length > 0 ? (
          <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {videos.map((item) => (
              <li key={item.title}>
                <ContentCard item={item} />
              </li>
            ))}
          </ul>
        ) : (
          <EmptyState text="As aulas serão publicadas aqui, com link direto para o YouTube." />
        )}
      </Section>

      <Section tone="sand" id="materiais">
        <SectionHeading eyebrow="Materiais" title="PDFs para baixar" />
        {pdfs.length > 0 ? (
          <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {pdfs.map((item) => (
              <li key={item.title}>
                <ContentCard item={item} />
              </li>
            ))}
          </ul>
        ) : (
          <EmptyState text="Os materiais em PDF serão disponibilizados aqui para download." />
        )}
      </Section>

      <CtaBand
        title="Acompanhe no Instagram"
        description="Novidades e dicas também aparecem no Instagram."
      >
        <ButtonLink href={siteConfig.instagram.url} variant="light" size="lg">
          {siteConfig.instagram.handle}
        </ButtonLink>
      </CtaBand>
    </main>
  );
}
