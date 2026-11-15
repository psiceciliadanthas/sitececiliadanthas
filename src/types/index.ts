export type NavItem = {
  label: string;
  shortLabel?: string; // versão curta, usada no menu do computador
  href?: string; // sem endereço = entrada ainda não publicada (não aparece no menu)
  description?: string; // frase curta, exibida no menu suspenso
  children?: NavItem[]; // submenu (ex.: "Atendimentos")
};

// Pilar de atuação exibido na página inicial.
export type Pillar = {
  number: string;
  title: string;
  description: string;
  href: string;
  linkLabel: string;
};

// Curso apresentado na vitrine. O site só apresenta; a inscrição acontece
// no link externo de venda informado em `enrollmentUrl`.
export type Course = {
  slug: string;
  title: string;
  description: string;
  audience: string; // público-alvo
  syllabus: string[]; // conteúdo programático (um item por tema)
  modality?: string; // ex.: formato e local do curso
  workload?: string; // carga horária
  price?: string; // só aparece se for preenchido
  image?: string; // caminho em /public/images/cursos/
  imageAlt?: string; // descrição da imagem (acessibilidade)
  enrollmentUrl?: string; // link externo de inscrição; vazio = sem botão
  featured?: boolean; // true = aparece em "Cursos em destaque"
};
