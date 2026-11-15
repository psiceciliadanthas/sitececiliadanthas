import type { Metadata } from "next";
import { CourseCard } from "@/components/sections/CourseCard";
import { CtaBand } from "@/components/sections/CtaBand";
import { ProvisionalNote } from "@/components/sections/ProvisionalNote";
import { ButtonLink } from "@/components/ui/Button";
import { Card, CardText, CardTitle } from "@/components/ui/Card";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { courses } from "@/data/courses";
import { siteConfig } from "@/data/site";
import { hidePlaceholders } from "@/lib/placeholders";
import type { Course } from "@/types";

export const metadata: Metadata = {
  title: "Cursos e formações",
  description: `Cursos e formações de ${siteConfig.name} para profissionais que atuam com desenvolvimento infantil: conhecimento transformado em prática.`,
};

// O que o visitante encontra em cada formação (reflete a estrutura dos cartões).
const inEachCourse = [
  { title: "Público-alvo", text: "Para quem a formação é indicada." },
  { title: "Conteúdo programático", text: "O que será estudado, de forma clara." },
  { title: "Modalidade e carga horária", text: "Formato e duração, quando informados." },
  { title: "Inscrição direta", text: "Um botão leva ao link de inscrição." },
];

const practice = [
  {
    number: "01",
    title: "Do conhecimento à prática",
    text: "A proposta é conectar a teoria ao que acontece no atendimento, na escola e na intervenção.",
  },
  {
    number: "02",
    title: "Pensado para quem atua",
    text: "Conteúdos voltados à rotina de profissionais de terapia e educação que trabalham com desenvolvimento infantil.",
  },
  {
    number: "03",
    title: "Recursos para aplicar",
    text: "O aprendizado pode se conectar aos recursos terapêuticos e educacionais da Pratika.",
  },
];

// Modelo exibido apenas enquanto não há cursos cadastrados em src/data/courses.ts.
// Não é um curso real: todos os campos são marcados como "a informar".
const templateCourse: Course = {
  slug: "modelo",
  title: "Nome do curso",
  description: "Descrição do curso, em duas ou três frases.",
  audience: "Para quem o curso é indicado.",
  syllabus: ["Tema ou módulo 1", "Tema ou módulo 2", "Tema ou módulo 3"],
  modality: "A informar",
  workload: "A informar",
  price: "A informar",
};

export default function CursosPage() {
  const featured = courses.filter((course) => course.featured);
  const catalog = courses.filter((course) => !course.featured);
  const hasCourses = courses.length > 0;

  return (
    <main>
      {/* 1. Apresentação das formações */}
      <Section tone="sand" size="lg" className="overflow-hidden">
        <div className="grid items-center gap-12 md:grid-cols-[1.2fr_0.8fr] md:gap-16">
          <div>
            <Eyebrow>Educação profissional</Eyebrow>
            <h1 className="mt-6">Cursos e formações</h1>
            <p className="lead mt-8 max-w-xl text-ink-soft">
              Formações para quem atua com desenvolvimento infantil e quer
              transformar conhecimento em prática profissional.
            </p>
            <p className="mt-5 max-w-xl text-ink-soft">
              Conheça as formações, veja a quem se destinam e o que cada uma
              aborda.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <ButtonLink href="#catalogo" size="lg">
                Ver catálogo
              </ButtonLink>
              <ButtonLink href="/contato" variant="outline" size="lg">
                Tirar dúvidas
              </ButtonLink>
            </div>
          </div>

          <Card tone="ivory" className="relative">
            <Eyebrow>Em cada formação</Eyebrow>
            <ul className="mt-5 divide-y divide-sand-deep">
              {inEachCourse.map((item) => (
                <li key={item.title} className="py-4 first:pt-0 last:pb-0">
                  <p className="font-display text-xl">{item.title}</p>
                  <p className="mt-1 text-sm text-ink-soft">{item.text}</p>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </Section>

      {/* 2. Cursos em destaque */}
      {/* Sem cursos cadastrados, o modelo só aparece em modo de revisão. */}
      {featured.length > 0 || (!hasCourses && !hidePlaceholders) ? (
        <Section tone="ivory" id="destaques">
          <SectionHeading
            eyebrow="Em destaque"
            title="Formações em destaque"
            description="As formações que merecem a sua atenção agora."
          />
          <div className="mt-12 space-y-8">
            {featured.length > 0 ? (
              featured.map((course) => (
                <CourseCard key={course.slug} course={course} variant="featured" />
              ))
            ) : (
              <>
                <CourseCard course={templateCourse} variant="featured" template />
                <ProvisionalNote className="max-w-2xl">
                  Este é um modelo de como cada curso em destaque será
                  apresentado. Cadastre os cursos em{" "}
                  <code>src/data/courses.ts</code> e marque{" "}
                  <code>featured: true</code> para exibi-los aqui.
                </ProvisionalNote>
              </>
            )}
          </div>
        </Section>
      ) : null}

      {/* 3. Catálogo de cursos */}
      <Section tone="sand" id="catalogo">
        <SectionHeading
          eyebrow="Catálogo"
          title="Todas as formações"
          description="Veja o público, o conteúdo e a carga horária de cada curso."
        />
        {catalog.length > 0 ? (
          <ul className="mt-12 grid gap-6 md:grid-cols-2">
            {catalog.map((course) => (
              <li key={course.slug}>
                <CourseCard course={course} />
              </li>
            ))}
          </ul>
        ) : hasCourses ? (
          <p className="mt-10 max-w-2xl text-ink-soft">
            Todas as formações disponíveis estão em destaque acima.
          </p>
        ) : hidePlaceholders ? (
          <p className="mt-10 max-w-2xl text-ink-soft">
            Em breve, novas formações estarão disponíveis aqui. Para saber
            mais, entre em contato.
          </p>
        ) : (
          <ProvisionalNote className="mt-10 max-w-2xl">
            Os cursos aparecerão aqui, cada um com imagem, descrição,
            público-alvo, conteúdo programático, modalidade, carga horária e
            botão de inscrição. Para cadastrar, edite{" "}
            <code>src/data/courses.ts</code>.
          </ProvisionalNote>
        )}
      </Section>

      {/* 4. Aprendizagem prática e aplicação profissional */}
      <Section tone="ivory" id="pratica">
        <SectionHeading
          eyebrow="Aprendizagem prática"
          title="Aplicação profissional em primeiro lugar"
          description="Aprender só faz diferença quando o conhecimento chega à prática."
        />
        <ol className="mt-12 grid gap-6 md:grid-cols-3">
          {practice.map((item) => (
            <li key={item.number}>
              <Card tone="sand" className="h-full">
                <p className="font-display text-3xl italic text-sage-deep" aria-hidden="true">
                  {item.number}
                </p>
                <CardTitle className="mt-4">{item.title}</CardTitle>
                <CardText>{item.text}</CardText>
                {item.number === "03" ? (
                  <div className="mt-6">
                    <ButtonLink href="/pratika" variant="outline">
                      Conhecer a Pratika
                    </ButtonLink>
                  </div>
                ) : null}
              </Card>
            </li>
          ))}
        </ol>
      </Section>

      {/* 5. Chamada para conhecer as formações */}
      <CtaBand
        title="Conheça as formações"
        description="Escolha a formação mais indicada para a sua prática ou tire dúvidas antes de decidir."
      >
        <ButtonLink href="#catalogo" variant="light" size="lg">
          Ver catálogo
        </ButtonLink>
        <ButtonLink href="/contato" variant="outlineLight" size="lg">
          Tirar dúvidas
        </ButtonLink>
      </CtaBand>
    </main>
  );
}
