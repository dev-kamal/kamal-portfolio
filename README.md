# Next.js Production Starter

This repository is a production-oriented Next.js App Router starter built with TypeScript, Tailwind CSS, typed environment variables, route-level UX states, and reusable UI primitives.

## Stack

- Next.js 16 with App Router
- React 19
- TypeScript
- Tailwind CSS 4
- ESLint 9 + Prettier 3

## Step-by-step setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000` in the browser.

## Quality commands

```bash
npm run lint
npm run typecheck
npm run build
npm run format:write
```

## Folder structure

```text
src
├── app
│   ├── api/health/route.ts
│   ├── error.tsx
│   ├── layout.tsx
│   ├── loading.tsx
│   ├── not-found.tsx
│   └── page.tsx
├── components
│   ├── home
│   ├── layout
│   └── ui
├── hooks
├── lib
├── services
├── styles
├── types
└── utils
```

## Key ideas

- Server components are the default. `src/app/page.tsx` loads data from `src/services/portfolio.service.ts`.
- Client code is isolated. The header lazy-loads the theme switcher because it is non-critical interactivity.
- Theme tokens live in `src/styles/theme.css`, keeping color, radius, and typography centralized.
- Environment values are validated in `src/lib/env.ts`.
- The reusable `Button`, `Badge`, and `Card` primitives live in `src/components/ui`.

## Example files

### Typed environment layer

```ts
import { z } from "zod";

const envSchema = z.object({
  NEXT_PUBLIC_SITE_URL: z.url().default("http://localhost:3000"),
  PORTFOLIO_OWNER: z.string().min(2).default("Kamal"),
});

export const env = envSchema.parse(process.env);
```

### Reusable button primitive

```tsx
export function Button({ asChild = false, ...props }: ButtonProps) {
  const Component = asChild ? Slot : "button";

  return <Component className={cn(buttonVariants())} {...props} />;
}
```

### API route example

```ts
export async function GET() {
  return NextResponse.json({
    status: "ok",
    timestamp: new Date().toISOString(),
  });
}
```

## Environment variables

`NEXT_PUBLIC_SITE_NAME`

`NEXT_PUBLIC_SITE_URL`

`PORTFOLIO_OWNER`

`CONTACT_EMAIL`

`FEATURE_FLAG_CASE_STUDIES`

## Notes

- Absolute imports are enabled through `@/*` in `tsconfig.json`.
- `layout.tsx` handles fonts, metadata, header, footer, and theme initialization.
- `loading.tsx` and `error.tsx` provide route-level UX without polluting page components.
