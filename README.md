# Hy Greeting Experience

Friendly, playful greeting generator built with Next.js. Type your name, pick a vibe, and watch the headline and animated bubble update on the fly.

## Getting Started

### Prerequisites

- Node.js 18.17 or newer
- npm 9+

### Installation

```bash
npm install
npm run dev
```

Open `http://localhost:3000` to explore the app. Update the name field or switch greeting variants to see instant feedback.

### Production workflow

```bash
npm run build
npm start
```

## Project Structure

```
app/
 ├─ layout.tsx      # Global layout + metadata
 ├─ page.tsx        # Interactive greeting UI
 └─ globals.css     # Shared styling
next.config.mjs     # Next.js configuration
tsconfig.json       # TypeScript configuration
```

## Scripts

- `npm run dev` – launch the Next.js dev server
- `npm run build` – create an optimized production build
- `npm start` – serve the production build
- `npm run lint` – run ESLint with Next.js defaults

## License

MIT
