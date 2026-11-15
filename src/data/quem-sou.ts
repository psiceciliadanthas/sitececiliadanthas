import type { ProfileFieldData } from "@/components/sections/ProfileField";
import { siteConfig } from "@/data/site";

// ===========================================================================
// Conteúdo editável da página "Quem sou".
//
// COMO PREENCHER UM CAMPO: escreva o texto em `value`. Enquanto `value` estiver
// vazio, o site mostra um espaço tracejado escrito "Preencher". Ao preencher,
// ele vira texto normal da página, sem mexer em mais nada.
//
// COMO COLOCAR UMA FOTO: salve a imagem em public/images/quem-sou/ e escreva o
// caminho em `src`. Exemplo: src: "/images/quem-sou/retrato.jpg"
// Formatos recomendados: JPG ou WebP, com no máximo 500 KB.
// ===========================================================================

export const photos = {
  // Retrato principal (formato vertical, em arco). Sugestão: fundo neutro.
  hero: {
    src: "/images/quem-sou/retrato.jpg",
    alt: `Retrato profissional de ${siteConfig.name}`,
    label: "Retrato profissional (vertical)",
  },
  // Foto de atuação profissional (formato horizontal).
  atuacao: {
    src: "/images/quem-sou/atuacao.jpg",
    alt: `${siteConfig.name} sorrindo, sentada no chão com brinquedos e o livro O monstro das cores`,
    label: "Foto em atuação profissional (horizontal)",
  },
  // Foto ligada aos projetos: clínica, estúdio ou trabalho (formato horizontal).
  empreendedora: {
    src: "/images/quem-sou/projetos.jpg",
    alt: `${siteConfig.name} sentada em uma cadeira, sorrindo`,
    label: "Foto nos projetos ou na clínica (horizontal)",
  },
};

// 2. Minha trajetória profissional
export const trajetoria: ProfileFieldData[] = [
  {
    label: "Formação acadêmica",
    hint: "Graduação, instituição e ano de conclusão.",
    value: "",
  },
  {
    label: "Especializações e formações complementares",
    hint: "Pós-graduações, cursos e certificações, com instituição e ano.",
    value: "",
  },
  {
    label: "Experiência profissional",
    hint: "Onde e com quem já atuou, e por quanto tempo.",
    value: "",
  },
  {
    label: "Registro profissional",
    hint: "Número do CRP, se desejar exibir no site.",
    value: "",
  },
];

// 3. Atuação na psicologia e no desenvolvimento infantil
export const atuacao: ProfileFieldData[] = [
  {
    label: "Público e abordagem",
    hint: "Quem você atende e a abordagem teórica que orienta o seu trabalho.",
    value: "",
  },
  {
    label: "Um olhar seu sobre o desenvolvimento infantil",
    hint: "Uma frase ou um parágrafo, nas suas palavras.",
    value: "",
  },
];

// 4. Formação de profissionais
export const formacaoProfissionais: ProfileFieldData[] = [
  {
    label: "Experiência como professora, supervisora ou mentora",
    hint: "Se houver: instituições, turmas, tempo de atuação.",
    value: "",
  },
];

// 5. Visão sobre recursos terapêuticos e intervenções
export const visao: ProfileFieldData[] = [
  {
    label: "Minha visão, em minhas palavras",
    hint: "Como você enxerga o papel dos recursos terapêuticos e das intervenções.",
    value: "",
  },
];

// 6. Atuação empreendedora
export const empreendedora: ProfileFieldData[] = [
  {
    label: "Minha história como empreendedora",
    hint: "Como surgiram a Semear e a Pratika, e o que as une.",
    value: "",
  },
  {
    label: "O que me move",
    hint: "Um valor ou uma curiosidade pessoal que define o seu jeito de trabalhar.",
    value: "",
  },
];
