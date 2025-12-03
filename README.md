# Admin Portal

React admin portal with authentication, dashboard analytics, and items management.

## Tech Stack

- React 18 + TypeScript 5
- Redux Toolkit (state management)
- React Router 6 (routing)
- Axios (HTTP client)
- MSW 2.0 (API mocking)
- Tailwind CSS (styling)
- Recharts (charts)
- Vite (build tool)

## Setup/Run Instructions

```bash
# 1. Clone the repository
git clone <repository-url>
cd Admin-Task

# 2. Install dependencies
npm install

# 3. Initialize MSW (Mock Service Worker)
npx msw init public/ --save

# 4. Start dev server (http://localhost:5173)
npm run dev
```

**Login**: Use email/password (e.g., `ava@example.com` / `password123`)

### Prerequisites

- Node.js v18.0.0 or higher
- npm v8.0.0 or higher
- Modern browser with Service Worker support

## Assumptions

- Mock API using MSW (no real backend required)
- Data persists in memory only (resets on refresh)
- Only Read & Update operations (no Create/Delete)
- 30 pre-seeded mock items
- Modern browser with Service Worker support

## Design Decisions

- **Feature-based structure**: Co-locates related code for maintainability
- **Custom hooks**: Encapsulates data fetching logic (`useItems`, `useStats`)
- **Redux for global state**: Auth, theme, and items cache only
- **MSW for mocking**: Network-level interception for realistic dev experience
- **Lazy loading routes**: Reduces initial bundle size
- **300ms search debounce**: Reduces API calls while typing
- **Skeleton screens**: Better perceived performance than spinners
- **TypeScript strict mode**: Maximum type safety
