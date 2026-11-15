import type { NavItem } from "@/types";

// Itens do menu e do rodapé, na ordem em que aparecem.
// Para renomear uma seção ou mudar o endereço, edite aqui.
// Um item com "children" vira um menu suspenso (computador) ou expansível (celular).
// Uma entrada SEM "href" fica fora do menu até a página existir.
export const navigation: NavItem[] = [
  { label: "Início", href: "/" },
  { label: "Quem sou", href: "/quem-sou" },
  { label: "Cursos e formações", shortLabel: "Cursos", href: "/cursos" },
  { label: "Pratika", href: "/pratika" },
  { label: "Supervisões", href: "/supervisoes" },
  {
    label: "Atendimentos",
    children: [
      {
        label: "Terapias Individuais",
        description: "Psicoterapia para crianças e adolescentes.",
        href: "/terapias",
      },
      {
        // Página ainda não desenvolvida: sem "href", não aparece em lugar nenhum.
        // Quando a página existir, acrescente href: "/orientacao-parental".
        label: "Orientação Parental",
        description: "Apoio e orientação para pais e responsáveis.",
      },
      {
        label: "Semear Clínica Integrada",
        description: "Serviços multidisciplinares.",
        href: "/semear",
      },
    ],
  },
  { label: "Conteúdos", href: "/conteudos" },
  { label: "Contato", href: "/contato" },
];

export type NavLink = NavItem & { href: string };

// Só os itens com endereço (usado no menu, rodapé e sitemap).
export function visibleChildren(item: NavItem): NavLink[] {
  return (item.children ?? []).filter((child): child is NavLink => Boolean(child.href));
}

// Lista simples de páginas, sem grupos e sem entradas pendentes.
export const flatNavigation: NavLink[] = navigation.flatMap((item): NavLink[] =>
  item.children ? visibleChildren(item) : item.href ? [item as NavLink] : [],
);
