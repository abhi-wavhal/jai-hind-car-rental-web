# Jai Hind Car Rental — Web Application

Production-ready web application for **Jai Hind Car Rental** (Pune, Maharashtra).

## Technology Stack
- **Framework:** React 19 + TypeScript
- **Bundler:** Vite
- **Styling:** CSS Modules & Semantic Design Tokens (Custom CSS Properties)
- **Routing:** React Router v7
- **Testing:** Vitest + React Testing Library + Jest DOM
- **Linting:** ESLint (Flat Config with TypeScript & React Hooks)

## Development Ports (Strict)
- **Development Server:** `http://127.0.0.1:4174` (Strict Port)
- **Preview Server:** `http://127.0.0.1:4175` (Strict Port)
- *Note:* Port `5173` is strictly prohibited.

## Available Scripts
```bash
npm run dev        # Start development server on port 4174
npm run build      # Typecheck and build production bundle into /dist
npm run preview    # Preview production bundle on port 4175
npm run lint       # Run ESLint across TypeScript and React source
npm run typecheck  # Run strict TypeScript compiler verification
npm run test       # Run Vitest automated test suite
```

## Project Directory Organization
```
src/
├── app/           # Root App component and initial smoke test
├── components/    # Reusable UI component library (Phase 2+)
├── pages/         # Page route views (Phase 5+)
├── layouts/       # Header, Footer, and Shell layouts (Phase 3+)
├── data/          # Centralized typed fleet and content stores (Phase 4+)
├── hooks/         # Custom React hooks (Theme, Fleet filtering)
├── styles/        # Global CSS variables, reset, and base styles
├── types/         # TypeScript interface and type declarations
└── main.tsx       # Application mounting entry point
```

