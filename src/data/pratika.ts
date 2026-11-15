// ===========================================================================
// PRATIKA — configurações editáveis da página.
//
// LINK DE ASSINATURA: quando tiver o endereço de assinatura, cole-o completo
// (começando com https://) em `subscribeUrl`. O botão "Assinar a Pratika"
// aparece sozinho e leva o visitante até ele. Enquanto estiver vazio, o site
// mostra "Assinatura em breve", sem botão e sem endereço fictício.
//
// IMAGENS DA PLATAFORMA: salve as capturas de tela em public/images/pratika/
// (JPG ou WebP, até 500 KB) e escreva o caminho em `src` da tela correspondente.
// Exemplo: src: "/images/pratika/biblioteca.jpg". Enquanto `src` estiver vazio,
// o site mostra uma ilustração identificada como tal.
// ===========================================================================
export const pratika = {
  subscribeUrl: "",
};

// Devolve o link de assinatura só se for um endereço completo e válido.
export function getSubscribeUrl(): string | null {
  const url = pratika.subscribeUrl.trim();
  if (!url || !/^https?:\/\/\S+$/i.test(url)) return null;
  return url;
}

export type ScreenKind = "biblioteca" | "atendimento" | "organizador";

export type ScreenSlot = {
  kind: ScreenKind;
  title: string;
  description: string;
  src?: string;
  alt: string;
};

// Telas apresentadas em "Veja como os materiais se organizam".
export const screens: ScreenSlot[] = [
  {
    kind: "biblioteca",
    title: "Biblioteca de atividades",
    description: "Atividades organizadas por categorias de habilidades.",
    src: "",
    alt: "Tela da biblioteca de atividades da Pratika",
  },
  {
    kind: "atendimento",
    title: "Modo Atendimento",
    description:
      "Atividades interativas na tela, para usar com a criança durante o atendimento.",
    src: "",
    alt: "Tela do Modo Atendimento da Pratika",
  },
  {
    kind: "organizador",
    title: "Organizador de Intervenções",
    description:
      "Atividades por paciente, habilidades, objetivos, planejamento e histórico de utilização.",
    src: "",
    alt: "Tela do Organizador de Intervenções da Pratika",
  },
];
