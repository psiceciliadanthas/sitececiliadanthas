import Image from "next/image";
import { cn } from "@/lib/cn";
import { hidePlaceholders } from "@/lib/placeholders";

type PhotoShape = "arch" | "portrait" | "landscape";

// Formatos da moldura. "arch" é o arco do retrato principal.
const shapes: Record<PhotoShape, string> = {
  arch: "aspect-[4/5] rounded-t-[999px] rounded-b-card",
  portrait: "aspect-[4/5] rounded-card",
  landscape: "aspect-[4/3] rounded-card",
};

type PhotoFrameProps = {
  src?: string; // caminho em /public, por exemplo "/images/quem-sou/retrato.jpg"
  alt: string;
  label: string; // texto do espaço reservado enquanto não há foto
  soonLabel?: string; // aviso do espaço reservado (padrão: "Foto em breve")
  shape?: PhotoShape;
  priority?: boolean; // true só para a foto do topo da página
  sizes?: string;
  className?: string;
};

// Moldura de fotografia. Sem `src`, mostra um espaço reservado identificado;
// com `src`, exibe a foto otimizada, sem alterar o layout.
export function PhotoFrame({
  src,
  alt,
  label,
  soonLabel = "Foto em breve",
  shape = "portrait",
  priority = false,
  sizes = "(min-width: 768px) 40vw, 100vw",
  className,
}: PhotoFrameProps) {
  return (
    <div className={cn("relative overflow-hidden", shapes[shape], className)}>
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          className="object-cover"
        />
      ) : hidePlaceholders ? (
        // Publicação sem foto ainda: bloco de cor suave, sem texto.
        <div aria-hidden="true" className="h-full w-full bg-sage-mist" />
      ) : (
        <div
          role="img"
          aria-label={`Espaço reservado para foto: ${label}`}
          className="flex h-full w-full flex-col items-center justify-center gap-2 border border-dashed border-sage/50 bg-sage-mist px-6 text-center"
        >
          <span className="eyebrow text-sage-deep">{soonLabel}</span>
          <span className="text-sm text-ink-soft">{label}</span>
        </div>
      )}
    </div>
  );
}
