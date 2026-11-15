# Site Profissional — Cecília Dantas

Portal profissional independente, feito com **Next.js (App Router)**, **TypeScript** e **Tailwind CSS v4**.
Sem banco de dados, login ou pagamentos.

## Como executar no computador

Requisito: Node.js 20.9 ou superior (recomendado 22).

```bash
npm install        # só na primeira vez
npm run dev        # http://localhost:3000
```

| Comando             | O que faz                                       |
| ------------------- | ----------------------------------------------- |
| `npm run dev`       | Servidor de desenvolvimento                     |
| `npm run build`     | Gera a versão de produção                       |
| `npm run start`     | Serve a versão de produção (rode o build antes) |
| `npm run typecheck` | Verifica os tipos do TypeScript                 |

## Páginas

Início · Quem sou · Cursos e formações · Pratika · Supervisões · Semear Clínica Integrada · Terapias · Conteúdos · Contato.
(`/identidade` é um guia visual interno, fora do menu e sem indexação; pode ser apagado antes de publicar: pasta `src/app/identidade`.)

## Onde editar cada informação

Todo o conteúdo editável está em `src/data/`. Campos vazios mostram um aviso "Preencher" no modo de revisão e **nunca** geram botões ou links quebrados.

| O que mudar                                  | Arquivo                       |
| -------------------------------------------- | ----------------------------- |
| Nome, frase, descrição, Instagram, endereço do site | `src/data/site.ts`      |
| WhatsApp e e-mail                            | `src/data/contact.ts`         |
| Cursos, preços e links de inscrição          | `src/data/courses.ts`         |
| Link de assinatura e telas da Pratika        | `src/data/pratika.ts`         |
| Vídeos e PDFs da página Conteúdos            | `src/data/contents.ts`        |
| Textos e fotos de Quem sou                   | `src/data/quem-sou.ts`        |
| Supervisões (público, valores, formato)      | `src/data/supervisoes.ts`     |
| Semear (equipe, endereço, horários, fotos)   | `src/data/semear.ts`          |
| Itens do menu (inclui o submenu "Atendimentos"; "Orientação Parental" entra quando receber um `href`) | `src/data/navigation.ts` |

Fotos: coloque os arquivos em `public/images/<pasta da página>/` e informe o caminho (ex.: `/images/quem-sou/foto.jpg`) no arquivo de dados correspondente, com o texto alternativo (`alt`).
PDFs: coloque em `public/materiais/` e use `/materiais/nome.pdf`.

## Preparar a publicação (Vercel)

1. Preencha, em `src/data/`, o que já tiver (WhatsApp, e-mail, fotos, textos). O que faltar pode ficar vazio.
2. Envie o projeto ao GitHub e importe o repositório na Vercel (plano gratuito).
3. Em **Settings → Environment Variables** da Vercel, adicione:
   - `NEXT_PUBLIC_HIDE_PLACEHOLDERS` = `true` — esconde os avisos de rascunho ("Preencher", "Foto em breve", "Conteúdo provisório") para o público.
   - `NEXT_PUBLIC_SITE_URL` = endereço final (ex.: `https://www.seudominio.com.br`) — opcional; sem ele, a Vercel informa o endereço automaticamente.
4. Faça o deploy. Depois de abrir o endereço, confira cada página no celular e no computador.
5. Domínio próprio: Vercel → **Settings → Domains**.

Para voltar a ver os avisos de rascunho, remova a variável ou use `false` (`.env.example` mostra o formato; para uso local, copie-o para `.env.local`).

## Checklist antes de divulgar

- [ ] WhatsApp e e-mail em `contact.ts`
- [ ] Fotos reais (Quem sou, Supervisões, Semear)
- [ ] Textos de Quem sou, Supervisões e Semear preenchidos
- [ ] Cursos e links de inscrição em `courses.ts` (ou deixar vazio)
- [ ] Link de assinatura da Pratika em `pratika.ts`
- [ ] Página Terapias revisada (dados práticos)
- [ ] Conferir o @ do Instagram em `site.ts`
- [ ] Imagem de compartilhamento (Open Graph), se desejada
- [ ] `NEXT_PUBLIC_HIDE_PLACEHOLDERS=true` na Vercel
