import type { ProfileFieldData } from "@/components/sections/ProfileField";

// ===========================================================================
// SEMEAR CLÍNICA INTEGRADA — conteúdo editável da página.
//
// FOTOS: salve as imagens em public/images/semear/ (JPG ou WebP, até 500 KB)
// e escreva o caminho em `src`. Exemplo: "/images/semear/recepcao.jpg".
// Enquanto `src` estiver vazio, o site mostra um espaço reservado.
//
// CAMPOS "Preencher": escreva o texto em `value`. Enquanto estiver vazio,
// aparece um espaço tracejado; ao preencher, vira texto normal da página.
//
// SERVIÇOS: edite o texto de cada um ou use `details` para acrescentar uma
// informação a mais (por exemplo, como é o atendimento). Se `details` ficar
// vazio, nada aparece.
// ===========================================================================

export const photos = {
  // Imagem principal da apresentação (horizontal): fachada ou ambiente da clínica.
  hero: {
    src: "/images/semear/fachada.jpg",
    alt: "Fachada da Semear Clínica Integrada, com o logotipo na parede",
    label: "Foto da clínica (horizontal)",
  },
  // Imagem pequena sobreposta à principal (vertical): um detalhe do espaço.
  detail: {
    src: "/images/semear/brinquedoteca.jpg",
    alt: "Sala de atendimento infantil da Semear, com tapete de espuma, brinquedos e poltronas",
    label: "Detalhe do espaço (vertical)",
  },
  // Imagem ao lado do propósito (vertical): ambiente acolhedor.
  purpose: {
    src: "/images/semear/sala.jpg",
    alt: "Sala de atendimento da Semear, com cortina clara, poltrona e cadeira infantil",
    label: "Ambiente acolhedor (vertical)",
  },
  // Foto da equipe (horizontal).
  team: {
    src: "",
    alt: "Equipe da Semear Clínica Integrada",
    label: "Foto da equipe (horizontal)",
  },
};

// 2. Propósito e visão de cuidado — campo para as palavras da própria clínica.
export const purposeFields: ProfileFieldData[] = [
  {
    label: "O propósito da Semear, em suas palavras",
    hint: "Conte por que a clínica existe e como enxerga o cuidado com as famílias.",
    value: "",
  },
];

// 3 a 8. Serviços confirmados. Textos escritos para famílias, sem termos técnicos.
export type Service = {
  title: string;
  text: string;
  details?: string;
};

export const services: Service[] = [
  {
    title: "Psicologia",
    text: "Um espaço para cuidar do bem-estar emocional e do comportamento, com escuta e respeito ao ritmo de cada pessoa.",
    details: "",
  },
  {
    title: "Fonoaudiologia",
    text: "Cuidado com a comunicação: a fala, a linguagem e a forma de se expressar e de se relacionar.",
    details: "",
  },
  {
    title: "Psicopedagogia",
    text: "Apoio ao aprender: como cada criança e adolescente aprende e se desenvolve na vida escolar.",
    details: "",
  },
  {
    title: "Nutrição",
    text: "Cuidado com a alimentação e com a relação de cada pessoa com a comida.",
    details: "",
  },
  {
    title: "ABA",
    text: "Intervenção baseada na Análise do Comportamento Aplicada (ABA), voltada ao desenvolvimento de habilidades no dia a dia.",
    details: "",
  },
  {
    title: "Grupos de desenvolvimento de habilidades",
    text: "Atividades em grupo voltadas ao desenvolvimento de habilidades.",
    details: "",
  },
];

// 9. Proposta multidisciplinar — como a equipe trabalha em conjunto.
export const teamFields: ProfileFieldData[] = [
  {
    label: "Como a equipe trabalha em conjunto",
    hint: "Conte como as áreas conversam entre si e como a família é acompanhada.",
    value: "",
  },
  {
    label: "Nossa equipe",
    hint: "Apresente os profissionais da clínica, com nome e área de atuação.",
    value:
      "Nossa equipe reúne profissionais de psicologia, fonoaudiologia, nutrição, psicopedagogia, grupos terapêuticos e outras áreas.",
  },
];

// 10. Informações práticas — preencha quando estiverem definidas.
export const practicalFields: ProfileFieldData[] = [
  {
    label: "Endereço",
    hint: "Informe onde fica a clínica.",
    value: "Rua Santo Antônio, 136, Centro. Cajazeiras, Paraíba.",
  },
  {
    label: "Horários de funcionamento",
    hint: "Informe os dias e horários de atendimento.",
    value: "Das 08h às 11h30 e das 13h às 19h, com horário marcado.",
  },
  {
    label: "Como agendar o primeiro atendimento",
    hint: "Explique o passo a passo para as famílias.",
    value: "",
  },
];
