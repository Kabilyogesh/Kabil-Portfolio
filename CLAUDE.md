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

## Git workflow

- `main` = **PROD** (Vercel production). `develop` = **DEV/TEST**.
- Never commit directly to `main` or `develop`; both are protected and only accept PRs.
- New work: branch from `develop` as `feature/<name>`, `fix/<name>` or `chore/<name>`, then open a PR into `develop`.
- Releases: open a PR from `develop` → `main` once `develop` is stable. PRs into `main` from any other branch fail the _Release guard_ check.
- CI (`.github/workflows/ci.yml`) runs lint, format check, type-check and build on every PR and push to `develop`/`main`; it must pass before merging.

## Project structure

```
src/
  pages/        # File-based routes (index.astro = /)
  layouts/      # Page shells; Layout.astro imports global.css and sets <head> meta
  components/   # Reusable .astro components
  styles/       # global.css (Tailwind entry: @import "tailwindcss")
  content/      # Content collections (schema in src/content.config.ts)
    works/      # One Markdown file per project; file name = URL slug
    posts/      # Blog posts (external links, e.g. Medium)
  data/         # Typed site content: profile.ts, about.ts, resume.ts, quick-bits.ts
  assets/       # Images, optimised by Astro (brand, profile, about, works/<slug>, posts, resume)
public/         # Static files served as-is (favicon, resume.pdf)
```

## Content

All portfolio content lives in `src/content/` and `src/data/`, separate from the design, so pages only read from it.

- Projects: `getCollection('works')`, sorted by `data.order`; render the body with `render(entry)`. Images inside the Markdown use relative paths to `src/assets/works/<slug>/`.
- Blog: `getCollection('posts')`. Posts link out (`data.url`) and have no body.
- Profile, socials, About, resume and Quick Bits are plain TS exports from `src/data/`, with images imported so they can go straight into `<Image />`.
- Every image needs meaningful alt text (stored next to it).
- To add a project: add `src/content/works/<slug>.md` matching the schema, and put its images in `src/assets/works/<slug>/`.

## Conventions

- Every page wraps its content in `src/layouts/Layout.astro` and passes `title` / `description` props.
- Prefer `.astro` components; only add a UI framework (React etc.) via `npx astro add <name>` if a component truly needs client-side interactivity.
- Style with Tailwind utility classes. Tailwind v4 is configured CSS-first: theme customizations go in `src/styles/global.css` using `@theme`, not a `tailwind.config.js`.
- Keep the site static (no SSR adapter) unless a feature requires it.
- Optimize images with `astro:assets` (`<Image />`) and keep them in `src/assets/`.
- Formatting: 2-space indent, single quotes, semicolons, 100-char lines (Prettier enforces; it also sorts Tailwind classes).
