# Site Carlos Amaral

Site pessoal e comercial de Carlos Amaral: desenvolvedor fullstack focado em IA que vende sites, apps, sistemas e agentes de IA. Publicado em https://carlosabdoamaral.com (Firebase Hosting; https://carlosabdoamaral-site.web.app também abre).
O `README.md` da raiz é o perfil do GitHub (este repositório tem o nome do usuário). Não substituir por documentação do site.

## Stack (padrão da intranet CIS)
- `frontend/`: Vue 3 + TypeScript + Vite, componentes em classes (vue-facing-decorator, `toNative`), vue-router, PWA (vite-plugin-pwa, atualização automática), Vitest.
- Única diferença da intranet: `vite-ssg` pré-renderiza cada rota em HTML (site público precisa de SEO). Por isso `window`, `document` e `localStorage` só em `mounted`.
- Sem Pinia, sem Tailwind, sem backend. Fontes Geist e ícones Phosphor via npm.
- Deploy: GitHub Actions. PR gera prévia no Firebase; merge na `main` publica.

## Camadas do frontend (dependência num único sentido)
data, types, utils (puros) → services → stores → views → components → layouts e App.vue
- Todo texto visível mora em `src/data/`. Componentes não têm texto de conteúdo.
- Título e descrição de cada página vêm de `src/data/paginas.ts`.
- Só a home entra no bundle inicial; as outras views são lazy (`src/router/rotas.ts`).
- Movimento: curva `--curva`, entradas de 0,5 a 0,8s, só `transform`, `translate`, `scale` e `opacity`. `v-revelar` (entrada em sequência), `v-ponteiro` (mouse), `.profundidade` (rolagem, em moldura com `overflow: clip`), `.toque` (cartões), `NumeroContado`, `TituloLinhas` e `CeuVivo`. Nada some sem JS nem com `prefers-reduced-motion`.
- `/servicos` fala com donos de negócio de qualquer ramo: linguagem simples, sem termos técnicos, rótulo honesto em cada trabalho (Cliente, Protótipo ou Projeto próprio).
- Não há stores hoje. Se surgir estado compartilhado: classe singleton, chave versionada (`carlos-site.<nome>.v1`) e validação de cada campo lido.
- Tokens em CSS variables (`src/styles/base.css`), tema escuro (grafite) com claro (papel) pela preferência do sistema, sem cor de destaque (o acento é o próprio texto), cartões translúcidos pela classe `.cartao`, desfoque só no que flutua, mobile-first com breakpoint de 900px, foco visível, `prefers-reduced-motion`, contraste AA.

## Regras de ouro
- Nunca inventar fatos: clientes, números, depoimentos, prazos. Dado incerto fica fora ou vai marcado para o Carlos confirmar.
- Sem travessões (— ou –) em texto visível. `tests/conteudo.spec.ts` bloqueia.
- Português do Brasil em todo conteúdo.
- Projetos internos do empregador só de forma genérica, sem nomes, URLs ou imagens.
- Dados de saúde do Garmin (sono, HRV, frequência cardíaca, peso) nunca vão para o site.
- Testes e build passando antes de entregar. Commits pequenos em português.

## Comandos (`cd frontend`)
- `npm install` · `npm run dev` · `npm test` · `npm run build` (typecheck + SSG + 404/sitemap/llms.txt) · `npm run preview`

## Time de agentes (`.claude/agents/`)
pesquisador → copywriter → designer → dev-frontend → seo-geo → qa. Pesquisa e revisão rodam em paralelo; quem escreve arquivo trabalha um de cada vez.
