import type { ProfileFieldData } from "@/components/sections/ProfileField";
import { siteConfig } from "@/data/site";

// ===========================================================================
// SUPERVISÕES — conteúdo editável da página.
//
// CAMPOS COMERCIAIS E PESSOAIS: escreva o texto em `value`. Enquanto estiver
// vazio, o site mostra um espaço tracejado com o aviso "Preencher". Ao
// preencher, vira texto normal da página, sem mexer em mais nada.
//
// FOTO: salve em public/images/supervisoes/ (JPG ou WebP, até 500 KB) e
// escreva o caminho em `src`. Exemplo: "/images/supervisoes/retrato.jpg"
// ===========================================================================

export const photo = {
  src: "/images/supervisoes/retrato.jpg",
  alt: `Retrato profissional de ${siteConfig.name}`,
  label: "Retrato profissional (vertical)",
};

// 2. Para quem são as supervisões
export const audienceFields: ProfileFieldData[] = [
  {
    label: "Profissionais atendidos",
    hint: "Informe quais áreas e profissões podem participar.",
    value: "",
  },
  {
    label: "Nível de experiência",
    hint: "Informe o momento profissional para o qual a supervisão é indicada.",
    value: "",
  },
];

// 3. Temas e áreas de discussão (baseados nas áreas de atuação da marca).
// Edite os textos ou acrescente novos itens à lista.
export const topics = [
  {
    title: "Psicologia",
    text: "Reflexões e dúvidas da prática psicológica.",
  },
  {
    title: "Desenvolvimento infantil",
    text: "Compreensão do desenvolvimento e das necessidades de crianças e adolescentes.",
  },
  {
    title: "Educação profissional",
    text: "Formação continuada e desenvolvimento de quem atua na área.",
  },
  {
    title: "Recursos terapêuticos e intervenções",
    text: "Escolha e uso de recursos e intervenções no atendimento.",
  },
];

export const topicFields: ProfileFieldData[] = [
  {
    label: "Temas e demandas específicos",
    hint: "Liste outros temas que podem ser trazidos para a supervisão.",
    value: "",
  },
];

// 4. Minha abordagem de trabalho
export const approachFields: ProfileFieldData[] = [
  {
    label: "Minha abordagem teórica e metodológica",
    hint: "Descreva, nas suas palavras, a base que orienta o seu trabalho.",
    value: "",
  },
  {
    label: "Como conduzo o acompanhamento",
    hint: "Descreva o seu jeito de conduzir os encontros.",
    value: "",
  },
];

// 5. Como funciona o contato para solicitar informações
export const contactSteps = [
  {
    title: "Entre em contato",
    text: "Escolha o canal de sua preferência na página de contato.",
  },
  {
    title: "Conte o que você busca",
    text: "Compartilhe a sua área de atuação e o que deseja desenvolver.",
  },
  {
    title: "Receba as informações",
    text: "Você recebe os detalhes sobre formato, frequência e condições.",
  },
];

// Campos comerciais: preencha quando as condições estiverem definidas.
export const commercialFields: ProfileFieldData[] = [
  {
    label: "Modalidade",
    hint: "Informe o formato dos encontros.",
    value: "",
  },
  {
    label: "Frequência e duração",
    hint: "Informe a periodicidade e o tempo de cada encontro.",
    value: "",
  },
  {
    label: "Investimento",
    hint: "Informe os valores, se desejar exibi-los.",
    value: "",
  },
  {
    label: "Como participar",
    hint: "Informe requisitos e como garantir uma vaga.",
    value: "",
  },
];
