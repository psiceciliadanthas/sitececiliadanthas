// ===========================================================================
// CONTEÚDOS — o único arquivo que você edita para a página "Conteúdos".
//
// COMO ADICIONAR UM VÍDEO DO YOUTUBE: copie o modelo abaixo para dentro da
// lista `contents` (entre os colchetes), apague as linhas // e preencha.
//
//   {
//     kind: "video",
//     title: "Título da aula",
//     description: "Resumo da aula.",
//     url: "https://www.youtube.com/watch?v=...",   // link completo do vídeo
//   },
//
// COMO ADICIONAR UM PDF PARA BAIXAR: salve o arquivo em public/materiais/ e use:
//
//   {
//     kind: "pdf",
//     title: "Título do material",
//     description: "Resumo do material.",
//     url: "/materiais/nome-do-arquivo.pdf",        // ou um link completo https://
//   },
//
// Enquanto a lista estiver vazia, a página mostra "Em breve". Links vazios ou
// incompletos nunca viram botão.
// ===========================================================================
export type ContentKind = "video" | "pdf";

export type ContentItem = {
  kind: ContentKind;
  title: string;
  description: string;
  url: string;
};

export const contents: ContentItem[] = [];

// Devolve o link só se for um endereço completo (https://...) ou um arquivo do
// próprio site (começando com "/"). Qualquer outra coisa é ignorada.
export function getContentUrl(item: ContentItem): string | null {
  const url = item.url?.trim();
  if (!url) return null;
  if (/^https?:\/\/\S+$/i.test(url)) return url;
  if (/^\/[^\s/][^\s]*$/.test(url)) return url;
  return null;
}
