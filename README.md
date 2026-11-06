# basic-boilerplate-react

Boilerplate simples com **React 19 + Vite + TypeScript + React Router**, seguindo a organização do [pokedex-react](https://github.com/b1z3rr4/pokedex-react), mas tipado com TypeScript (sem JSDoc).

## Começando

```bash
npm install
npm run dev
```

| Script | O que faz |
| --- | --- |
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Typecheck + build de produção |
| `npm run typecheck` | Apenas checagem de tipos |
| `npm run lint` / `lint:fix` | ESLint (typescript-eslint, react-hooks, react-refresh) |
| `npm run preview` | Serve o build localmente |

## Estrutura

```
src/
├── components/
│   ├── layouts/   # layouts de rota (usam <Outlet />)
│   ├── features/  # componentes com regra/contexto de negócio (ex: header)
│   └── modules/   # componentes de UI reutilizáveis (ex: button)
├── pages/         # uma pasta por página/rota
├── routes/        # <Routes> com as <Route>s da aplicação
├── infra/         # http client tipado
├── types/         # tipos compartilhados
├── utils/         # funções utilitárias
└── index.css      # variáveis CSS globais (tokens de cor, fontes...)
```

Cada componente fica em `pasta/index.tsx` + `pasta/styles.css`.

## Path alias

`@/*` aponta para `src/*`, configurado em `tsconfig.app.json` (tipos/IDE) e `vite.config.ts` (build):

```ts
import { Button } from '@/components/modules/button'
```

## Adicionando uma rota

1. Crie a página em `src/pages/<nome>/index.tsx`.
2. Adicione um `<Route path="/<nome>" element={<Nome />} />` em `src/routes/index.tsx`.

As rotas usam os componentes `<BrowserRouter>`, `<Routes>` e `<Route>` do React Router, sem objetos de configuração.

## VSCode

A pasta `.vscode` já traz: ESLint corrigindo ao salvar, uso do TypeScript do projeto, imports não-relativos (`@/`) e `import type` automático, tasks (dev/lint/typecheck/build), launch config do Chrome e extensões recomendadas.
