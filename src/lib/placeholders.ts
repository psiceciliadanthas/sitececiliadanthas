// Interruptor dos marcadores de rascunho ("Preencher", "Conteúdo provisório",
// espaços de foto escritos "Foto em breve" e instruções de edição).
//
// Desligado (padrão): os marcadores aparecem, para você revisar o que falta.
// Ligado: o visitante não vê nenhum marcador. Para ligar na publicação,
// cadastre na Vercel (Settings > Environment Variables):
//   NEXT_PUBLIC_HIDE_PLACEHOLDERS = true
export const hidePlaceholders =
  process.env.NEXT_PUBLIC_HIDE_PLACEHOLDERS === "true";

// Verdadeiro se pelo menos um campo foi preenchido.
export function hasValue(fields: { value?: string }[]): boolean {
  return fields.some((field) => Boolean(field.value));
}

// Verdadeiro se o bloco de campos deve aparecer: sempre em modo de revisão;
// na publicação, só se houver algum campo preenchido.
export function showFields(fields: { value?: string }[]): boolean {
  return !hidePlaceholders || hasValue(fields);
}
