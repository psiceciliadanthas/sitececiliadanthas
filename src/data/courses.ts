import type { Course } from "@/types";

// ===========================================================================
// CATÁLOGO DE CURSOS — o único arquivo que você precisa editar para os cursos.
//
// COMO ADICIONAR UM CURSO: copie o modelo abaixo para dentro da lista `courses`
// (entre os colchetes), apague as linhas // e preencha. Só `slug`, `title`,
// `description`, `audience` e `syllabus` são obrigatórios; o resto é opcional
// e só aparece no site se for preenchido.
//
//   {
//     slug: "nome-do-curso",            // identificador, sem acento nem espaço
//     title: "Nome do curso",
//     description: "Descrição do curso.",
//     audience: "Para quem o curso é indicado.",
//     syllabus: ["Tema 1", "Tema 2", "Tema 3"],   // conteúdo programático
//     modality: "Online",               // opcional
//     workload: "20 horas",             // opcional (carga horária)
//     price: "R$ 000,00",               // opcional
//     image: "/images/cursos/nome-do-curso.jpg",  // opcional
//     imageAlt: "Descrição da imagem",  // opcional
//     enrollmentUrl: "",                // link de inscrição; cole o endereço completo
//     featured: true,                   // opcional: true = aparece em destaque
//   },
//
// COMO COLOCAR O LINK DE INSCRIÇÃO: cole o endereço completo, começando com
// https://, em `enrollmentUrl`. Enquanto estiver vazio, o site mostra
// "Inscrições em breve" no lugar do botão. Para trocar o link depois, edite
// somente essa linha.
//
// IMAGENS: salve em public/images/cursos/ (JPG ou WebP, até 500 KB).
// ===========================================================================
export const courses: Course[] = [];

// Devolve o link de inscrição apenas se for um endereço completo e válido.
// Assim, um link vazio ou digitado pela metade nunca vira um botão quebrado.
export function getEnrollmentUrl(course: Course): string | null {
  const url = course.enrollmentUrl?.trim();
  if (!url || !/^https?:\/\/\S+$/i.test(url)) return null;
  return url;
}
