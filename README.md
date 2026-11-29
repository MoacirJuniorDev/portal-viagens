# Portal de Viagens

Um portal de viagens desenvolvido com **Next.js** (App Router), **TypeScript** e **CSS Modules**, aplicando rotas baseadas em arquivos, componentes reutilizáveis, navegação com `next/link` e dados locais de destinos.

## Funcionalidades

- **Página inicial (`/`)**: Apresentação do portal de viagens e link direto para a listagem de destinos.
- **Página de destinos (`/destinos`)**: Exibe pelo menos quatro destinos turísticos utilizando o componente `CardDestino` e `.map()`.
- **Layout compartilhado (`Layout`)**: Cabeçalho com menu de navegação (`next/link`) e rodapé reutilizados em todas as páginas.
- **Estilos encapsulados**: Estilização feita com CSS Modules (`.module.css`), mantendo os estilos isolados por componente e página.
- **Dados locais**: Array tipado de destinos em `src/data/destinos.ts`.

## Estrutura do Projeto

```text
portal-viagens/
├── src/
│   ├── app/
│   │   ├── destinos/
│   │   │   ├── page.tsx
│   │   │   └── page.module.css
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   ├── page.module.css
│   │   └── page.tsx
│   ├── components/
│   │   ├── CardDestino.module.css
│   │   ├── CardDestino.tsx
│   │   ├── Layout.module.css
│   │   └── Layout.tsx
│   └── data/
│       └── destinos.ts
├── next.config.ts
├── package.json
└── tsconfig.json