// Canais de contato. Preencha os campos vazios quando tiver os dados reais;
// os botões da página de Contato aparecem automaticamente.
export const contact = {
  // WhatsApp: somente números, com país e DDD. Exemplo: "5585999999999"
  whatsapp: "5583993693878",
  // Mensagem que já vem escrita ao abrir o WhatsApp
  whatsappMessage: "Olá! Vim pelo site e gostaria de mais informações.",
  // E-mail profissional. Exemplo: "contato@seudominio.com.br"
  email: "ceciliadanthaspsi@gmail.com",
};

export function whatsappUrl(): string | null {
  if (!contact.whatsapp) return null;
  return `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(contact.whatsappMessage)}`;
}

export function emailUrl(): string | null {
  return contact.email ? `mailto:${contact.email}` : null;
}
