# NovaDash

# Built by Victor Oguntoyinbo

A modern analytics dashboard built with React + Vite, Recharts, Lucide icons, and Tailwind CSS.

## Tech Stack

- **React 18** — UI framework
- **Vite 5** — build tool & dev server
- **Recharts** — charts (Area, Bar, Line, Pie)
- **Lucide React** — icon set
- **Tailwind CSS** — utility CSS (available for extension)
- **Vercel** — deployment target

## Project Structure

```
novadash/
├── public/
│   └── favicon.svg
├── src/
│   ├── data/
│   │   ├── mockData.js      # All mock data & generators
│   │   └── theme.js         # Dark/light theme tokens
│   ├── hooks/
│   │   └── index.js         # useTheme, useMetrics, usePagination
│   ├── components/
│   │   ├── UI.jsx           # Shared primitives (MetricCard, Badge, Toggle…)
│   │   ├── Sidebar.jsx      # Collapsible navigation sidebar
│   │   └── Header.jsx       # Top bar with search, notifications, theme toggle
│   ├── pages/
│   │   ├── DashboardPage.jsx
│   │   ├── AnalyticsPage.jsx
│   │   ├── UsersPage.jsx
│   │   └── SettingsPage.jsx
│   ├── NovaDash.jsx         # Root app shell
│   ├── main.jsx             # React entry point
│   └── index.css            # Global styles + Tailwind directives
├── index.html
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── vercel.json
└── package.json
```

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Deploy to Vercel

```bash
# Install Vercel CLI (once)
npm i -g vercel

# Deploy
vercel
```

Or push to GitHub and import the repo at [vercel.com](https://vercel.com).

## Customisation

| What            | Where                               |
| --------------- | ----------------------------------- |
| Colour palette  | `src/data/theme.js`                 |
| KPI seed values | `src/hooks/index.js` → `useMetrics` |
| Mock users      | `src/data/mockData.js`              |
| Nav items       | `src/components/Sidebar.jsx`        |
| Chart data      | `src/data/mockData.js`              |
