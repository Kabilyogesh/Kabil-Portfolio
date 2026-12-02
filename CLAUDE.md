# Kabil Portfolio

Personal portfolio site. Static site built with **Astro 7**, **Tailwind CSS v4**, and **TypeScript (strict)**. Will be deployed to **Vercel**.

@AGENTS.md

## Commands

| Command           | What it does                                     |
| ----------------- | ------------------------------------------------ |
| `npm run dev`     | Dev server at http://localhost:4321              |
| `npm run build`   | Type-check (`astro check`) then build to `dist/` |
| `npm run preview` | Serve the production build locally               |
| `npm run check`   | Type-check only                                  |
| `npm run lint`    | ESLint (`lint:fix` to auto-fix)                  |
| `npm run format`  | Prettier write (`format:check` to verify)        |

Before considering a change done, run `npm run lint && npm run format:check && npm run build`.

## Project structure

```
src/
  pages/        # File-based routes (index.astro = /)
  layouts/      # Page shells; Layout.astro imports global.css and sets <head> meta
  components/   # Reusable .astro components
  styles/       # global.css (Tailwind entry: @import "tailwindcss")
public/         # Static assets served as-is (favicon, images, resume PDF)
```

## Conventions

- Every page wraps its content in `src/layouts/Layout.astro` and passes `title` / `description` props.
- Prefer `.astro` components; only add a UI framework (React etc.) via `npx astro add <name>` if a component truly needs client-side interactivity.
- Style with Tailwind utility classes. Tailwind v4 is configured CSS-first: theme customizations go in `src/styles/global.css` using `@theme`, not a `tailwind.config.js`.
- Keep the site static (no SSR adapter) unless a feature requires it.
- Optimize images with `astro:assets` (`<Image />`) and keep them in `src/assets/`.
- Formatting: 2-space indent, single quotes, semicolons, 100-char lines (Prettier enforces; it also sorts Tailwind classes).
