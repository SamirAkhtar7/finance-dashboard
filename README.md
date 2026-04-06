# Finance Dashboard

A lightweight personal finance dashboard built with React and Vite. This demo app visualizes transactions, income, and expenses using mock data persisted to the browser. It's a compact starter for learning React, Tailwind, Recharts, and Redux Toolkit.

## Key features

- Summary cards: current balance, total income, total expenses
- Time-based charts: monthly trends and balances
- Category breakdown: spending donut/pie chart
- Transactions table: search, sort, filters, add/edit/delete
- Role simulation: viewer vs admin (admin can mutate data)
- Theme support: light/dark with localStorage persistence
- Export: CSV/JSON export of transactions

## Tech stack

- React + Vite
- Tailwind CSS
- Redux Toolkit + react-redux
- Recharts for charts
- Local persistence via `localStorage` (mock API in `src/hooks/api.js`)

## Quick start

1. Install dependencies:

```bash
npm install
```

2. Start development server:

```bash
npm run dev
```

3. Open the app at `http://localhost:5173` (Vite default).

### Troubleshooting

- If you see runtime errors about missing Redux bindings, install `react-redux`:

```bash
npm install react-redux
```

- To reset demo data, clear the app's localStorage keys in your browser devtools.

## Project layout (high level)

- `src/pages/` — page-level views (Dashboard, Transactions, Insights)
- `src/components/` — UI components (Navbar, Sidebar, charts, tables)
- `src/hooks/api.js` — mock data + persistence helpers
- `src/store/` — Redux slice and store configuration
- `src/lib/financeUtils.js` — formatting and business helpers

## Recommended next steps (production)

- Replace the mock API with a real backend and convert data operations to async thunks.
- Add authentication and secure role-based access control.
- Add unit and integration tests (Jest, React Testing Library) and E2E tests (Cypress).
- Configure CI/CD and automate builds and deployments.

## Contributing

Contributions are welcome. Please open an issue or PR with a clear description and screenshots where appropriate.

## License

This demo is provided for learning and prototyping. Add a license file if you plan to open-source or distribute it.

Enjoy exploring and customizing your finance dashboard!
