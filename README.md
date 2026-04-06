# Finance Dashboard (Demo)

Simple React + Vite demo app to explore a personal finance dashboard with mock data.

Features

- Summary cards (balance, income, expenses)
- Time-based line chart (monthly balance)
- Category breakdown (donut)
- Transactions list with search, filters, sort
- Role simulation (viewer/admin) — admin can add/delete transactions
- Dark mode and localStorage persistence
- Export (CSV / JSON)

Run

1. Install deps: `npm install`
2. Start dev server: `npm run dev`

Notes

- No backend required; data persisted in `localStorage`.
- Charts are minimal, implemented with SVG/CSS for simplicity.

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
