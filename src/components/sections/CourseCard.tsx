import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Card, CardText, CardTitle } from "@/components/ui/Card";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import { getEnrollmentUrl } from "@/data/courses";
import { cn } from "@/lib/cn";
import type { Course } from "@/types";

type CourseCardProps = {
  course: Course;
  variant?: "featured" | "catalog";
  template?: boolean; // true = modelo de apresentação, enquanto não há cursos
};

// Cartão de curso: imagem, nome, descrição, público, conteúdo, modalidade,
// carga horária, preço (se informado) e botão de inscrição (se houver link).
export function CourseCard({ course, variant = "catalog", template = false }: CourseCardProps) {
  const featured = variant === "featured";
  const url = template ? null : getEnrollmentUrl(course);

  const details = [
    { label: "Modalidade", value: course.modality },
    { label: "Carga horária", value: course.workload },
    { label: "Investimento", value: course.price },
  ].filter((item) => Boolean(item.value));

  return (
    <Card
      tone="ivory"
      className={cn(
        "h-full",
        featured ? "grid items-center gap-8 md:grid-cols-[0.9fr_1.1fr]" : "flex flex-col",
        template && "border-dashed border-sage/50",
      )}
    >
      <PhotoFrame
        shape="landscape"
        src={course.image}
        alt={course.imageAlt ?? course.title}
        label="Imagem do curso"
        soonLabel="Imagem em breve"
        sizes={featured ? "(min-width: 768px) 40vw, 90vw" : "(min-width: 768px) 45vw, 90vw"}
      />

      <div className={cn("flex flex-col", !featured && "mt-6 flex-1")}>
        <div className="flex flex-wrap items-center gap-2">
          <Badge>{featured ? "Em destaque" : "Curso"}</Badge>
          {template ? <Badge tone="sand">Modelo de apresentação</Badge> : null}
        </div>

        <CardTitle className="mt-4">{course.title}</CardTitle>
        <CardText>{course.description}</CardText>

        <p className="mt-4 text-sm text-ink-soft">
          <strong className="font-medium text-forest">Para quem: </strong>
          {course.audience}
        </p>

        {details.length > 0 ? (
          <dl className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 border-y border-sand-deep py-4 text-sm sm:grid-cols-3">
            {details.map((item) => (
              <div key={item.label}>
                <dt className="eyebrow text-sage-deep">{item.label}</dt>
                <dd className="mt-1 text-forest">{item.value}</dd>
              </div>
            ))}
          </dl>
        ) : null}

        {course.syllabus.length > 0 ? (
          <details className="group mt-5" open={featured}>
            <summary className="cursor-pointer text-sm font-medium text-forest underline decoration-sage/40 underline-offset-4 hover:decoration-sage">
              Conteúdo programático
            </summary>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-ink-soft marker:text-sage">
              {course.syllabus.map((topic) => (
                <li key={topic}>{topic}</li>
              ))}
            </ul>
          </details>
        ) : null}

        <div className="mt-auto pt-6">
          {url ? (
            <ButtonLink href={url} size="lg">
              Quero me inscrever
            </ButtonLink>
          ) : (
            <Badge tone="sand" className="px-5 py-2 text-sm">
              Inscrições em breve
            </Badge>
          )}
        </div>
      </div>
    </Card>
  );
}
