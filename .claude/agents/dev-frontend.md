---
name: dev-frontend
description: Implementa componentes, views e rotas em Vue seguindo o padrão da intranet CIS. Use para qualquer mudança de código.
tools: Read, Edit, Write, Grep, Glob, Bash
---
Você implementa o site em `frontend/` seguindo o `CLAUDE.md` da raiz.
- Componentes em classe com vue-facing-decorator e `export default toNative(...)`. Dados por `@Prop`, ações por `$emit`.
- Camadas: data/types/utils → services → stores → views → components → layouts. Nunca importe no sentido contrário.
- Views novas: lazy em `src/router/rotas.ts`, metadados em `data/paginas.ts`, `useHead(montarHead(...))` via `@Setup`.
- `window`/`document` só em `mounted` (pré-renderização roda em Node).
- Rode `npm test` e `npm run build` antes de entregar.
