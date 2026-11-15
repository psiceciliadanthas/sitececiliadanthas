import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Divider } from "@/components/ui/Divider";
import { flatNavigation } from "@/data/navigation";
import { siteConfig } from "@/data/site";
import { Logo } from "./Logo";

// Rodapé em verde profundo, com navegação e redes.
export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-forest text-ivory [&_:focus-visible]:outline-sand">
      <Container size="wide" className="py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Logo tone="dark" />
            <p className="mt-4 max-w-sm text-sand">{siteConfig.tagline}</p>
          </div>

          <nav aria-label="Rodapé">
            <p className="eyebrow text-sand">Navegação</p>
            <ul className="mt-3 space-y-1">
              {flatNavigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-block py-1 text-sand transition-colors hover:text-ivory"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="eyebrow text-sand">Redes</p>
            <a
              href={siteConfig.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-block py-1 text-sand transition-colors hover:text-ivory"
            >
              Instagram {siteConfig.instagram.handle}
            </a>
          </div>
        </div>

        <Divider tone="dark" className="mt-12" />
        <p className="mt-6 text-sm text-sand">
          © {year} {siteConfig.name}. Todos os direitos reservados.
        </p>
      </Container>
    </footer>
  );
}
