// Endereço público do site, usado em links de compartilhamento e no mapa do site.
// Ordem: NEXT_PUBLIC_SITE_URL (se você definir) > endereço da própria Vercel > local.
function resolveSiteUrl(): string {
  const own = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (own) {
    const withProtocol = /^https?:\/\//i.test(own) ? own : `https://${own}`;
    return withProtocol.replace(/\/+$/, "");
  }
  const vercel =
    process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL;
  if (vercel) return `https://${vercel}`;
  return "http://localhost:3000";
}

// Informações gerais do site. Edite aqui os dados reais quando estiverem definidos.
export const siteConfig = {
  // Nome provisório
  name: "Cecília Dantas",
  tagline:
    "Transformando conhecimento em práticas que fazem a diferença no desenvolvimento infantil.",
  description:
    "Psicologia, desenvolvimento infantil, educação profissional e recursos terapêuticos.",
  expertise: [
    "Psicologia",
    "Desenvolvimento infantil",
    "Educação profissional",
    "Recursos terapêuticos",
  ],
  instagram: {
    handle: "@psiceciliadanthas",
    url: "https://www.instagram.com/psiceciliadanthas/",
  },
  locale: "pt-BR",
  url: resolveSiteUrl(),
};
