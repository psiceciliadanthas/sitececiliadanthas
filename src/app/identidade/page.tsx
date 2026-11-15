import type { Metadata } from "next";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card, CardText, CardTitle } from "@/components/ui/Card";
import { Divider } from "@/components/ui/Divider";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/data/site";

// Página interna de apoio para revisar a identidade visual.
// Não aparece em buscadores. Pode ser removida antes da publicação.
export const metadata: Metadata = {
  title: "Identidade visual",
  description: "Guia interno de cores, tipografia e componentes.",
  robots: { index: false, follow: false },
};

const palette = [
  { name: "Areia", hex: "#EDE7DC", token: "sand", swatch: "bg-sand" },
  { name: "Off-white", hex: "#F9F7F2", token: "ivory", swatch: "bg-ivory" },
  { name: "Verde sálvia", hex: "#66745F", token: "sage", swatch: "bg-sage" },
  { name: "Verde profundo", hex: "#303B32", token: "forest", swatch: "bg-forest" },
];

const support = [
  { name: "Areia escura", hex: "#DDD4C4", token: "sand-deep", swatch: "bg-sand-deep" },
  { name: "Sálvia escuro", hex: "#566350", token: "sage-deep", swatch: "bg-sage-deep" },
  { name: "Sálvia névoa", hex: "#E3E7DD", token: "sage-mist", swatch: "bg-sage-mist" },
  { name: "Texto suave", hex: "#4F5B52", token: "ink-soft", swatch: "bg-ink-soft" },
];

type SwatchProps = {
  name: string;
  hex: string;
  token: string;
  swatch: string;
};

function Swatch({ name, hex, token, swatch }: SwatchProps) {
  return (
    <Card tone="ivory" padding="sm">
      <div className={`h-24 rounded-xl border border-forest/10 ${swatch}`} />
      <p className="mt-4 font-medium text-forest">{name}</p>
      <p className="text-sm text-ink-soft">
        {hex} · {token}
      </p>
    </Card>
  );
}

export default function IdentidadePage() {
  return (
    <main>
      {/* Abertura */}
      <Section tone="ivory" size="md">
        <SectionHeading
          as="h1"
          eyebrow="Guia interno"
          title="Identidade visual"
          description="Página de apoio para revisar cores, tipografia e componentes do site. Ela não aparece em buscadores e pode ser removida antes da publicação."
        />
      </Section>

      {/* Cores */}
      <Section tone="sand" size="md">
        <SectionHeading
          eyebrow="Cores"
          title="Paleta"
          description="Quatro cores principais, com tons de apoio para bordas, hover e textos secundários."
        />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {palette.map((color) => (
            <Swatch key={color.token} {...color} />
          ))}
        </div>
        <p className="eyebrow mt-12 text-sage-deep">Tons de apoio</p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {support.map((color) => (
            <Swatch key={color.token} {...color} />
          ))}
        </div>
      </Section>

      {/* Tipografia */}
      <Section tone="ivory" size="md">
        <SectionHeading
          eyebrow="Tipografia"
          title="Títulos e textos"
          description="Cormorant Garamond nos títulos, para elegância. DM Sans nos textos, para leitura leve e limpa."
        />
        <div className="mt-12 space-y-10">
          <div>
            <Eyebrow>Rótulo (eyebrow)</Eyebrow>
            <h2 className="mt-4">Título de seção (H2)</h2>
          </div>
          <Divider />
          <h3>Subtítulo (H3)</h3>
          <h4>Título menor (H4)</h4>
          <Divider />
          <p className="quote-display max-w-2xl text-ink-soft">
            {`“${siteConfig.tagline}”`}
          </p>
          <p className="lead max-w-2xl text-ink-soft">
            Texto de destaque (lead): usado na abertura de seções para
            apresentar o assunto com mais respiro.
          </p>
          <p className="max-w-2xl text-ink-soft">
            Texto corrido: pensado para leitura confortável, com espaçamento
            entre linhas generoso e cor suave sobre o fundo off-white. Este é
            um exemplo de <a href="/identidade" className="link-soft text-forest">link discreto</a> dentro
            do texto.
          </p>
        </div>
      </Section>

      {/* Botões */}
      <Section tone="sand" size="md">
        <SectionHeading
          eyebrow="Botões"
          title="Ações"
          description="Formato arredondado, cores da marca e foco visível para navegação por teclado."
        />
        <div className="mt-12 flex flex-wrap items-center gap-4">
          <Button variant="primary">Primário</Button>
          <Button variant="secondary">Secundário</Button>
          <Button variant="outline">Contorno</Button>
          <Button variant="ghost">Discreto</Button>
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <Button size="md">Tamanho médio</Button>
          <Button size="lg">Tamanho grande</Button>
          <Button disabled>Desativado</Button>
        </div>
      </Section>

      {/* Cards */}
      <Section tone="ivory" size="md">
        <SectionHeading
          eyebrow="Cards"
          title="Cartões de conteúdo"
          description="Três tons, cantos arredondados e sombra suave. O primeiro é interativo: levanta levemente ao passar o mouse."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          <Card tone="ivory" interactive>
            <Badge>Exemplo</Badge>
            <CardTitle className="mt-5">Card claro</CardTitle>
            <CardText>
              Texto de exemplo para mostrar o estilo do cartão sobre fundo
              off-white.
            </CardText>
          </Card>
          <Card tone="sand">
            <Badge tone="sand">Exemplo</Badge>
            <CardTitle className="mt-5">Card areia</CardTitle>
            <CardText>
              Texto de exemplo para mostrar o estilo do cartão em tom de areia.
            </CardText>
          </Card>
          <Card tone="forest">
            <Badge tone="dark">Exemplo</Badge>
            <CardTitle className="mt-5">Card escuro</CardTitle>
            <CardText>
              Texto de exemplo para mostrar o estilo do cartão em verde
              profundo.
            </CardText>
          </Card>
        </div>
      </Section>

      {/* Seção escura */}
      <Section tone="forest" size="md">
        <SectionHeading
          tone="dark"
          eyebrow="Seção escura"
          title="Contraste e acolhimento"
          description="Fundo verde profundo para destacar um convite ou uma chamada importante."
        />
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Button variant="light" size="lg">
            Botão claro
          </Button>
          <Button variant="outlineLight" size="lg">
            Contorno claro
          </Button>
        </div>
        <Divider tone="dark" className="mt-14" />
        <p className="mt-6 text-sm text-sand">
          {siteConfig.name} · {siteConfig.instagram.handle}
        </p>
      </Section>
    </main>
  );
}
