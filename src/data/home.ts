import { siteConfig } from "@/data/site";

// Foto da página Início (retrato em formato de arco, ao lado da apresentação).
// Para trocar: salve a nova imagem em public/images/inicio/ e atualize `src`.
// Formatos recomendados: JPG ou WebP, com no máximo 500 KB.
export const photo = {
  src: "/images/inicio/retrato.jpg",
  alt: `Retrato de ${siteConfig.name}, sorrindo`,
  label: "Retrato profissional (vertical)",
};
