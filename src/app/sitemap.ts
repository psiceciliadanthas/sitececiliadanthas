import type { MetadataRoute } from "next";
import { flatNavigation } from "@/data/navigation";
import { siteConfig } from "@/data/site";

// Lista de páginas para buscadores (Google). Gerada a partir do menu.
export default function sitemap(): MetadataRoute.Sitemap {
  return flatNavigation.map((item) => ({
    url: `${siteConfig.url}${item.href === "/" ? "" : item.href}`,
    lastModified: new Date(),
  }));
}
