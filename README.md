# Animated Portfolio Starter

Production-ready starter foundation for an advanced portfolio with clean architecture, scalable modules, and animation infrastructure.

## Stack

- Next.js 16 (App Router)
- TypeScript (strict mode)
- Tailwind CSS v4
- shadcn/ui-compatible setup
- Framer Motion
- GSAP + ScrollTrigger
- Lenis smooth scrolling
- React Three Fiber (setup-ready)

## Scripts

```bash
npm run dev
npm run lint
npm run typecheck
npm run build
npm run format
npm run format:write
```

## Project Structure

```text
src/
	app/
	animations/
	components/
		shared/
		ui/
	config/
	features/
		home/sections/
	hooks/
	lib/
	providers/
	styles/
	types/
```

## Architecture Notes

- `features/`: feature-first modules for sections and future pages.
- `animations/`: reusable animation wrappers (Framer/GSAP).
- `hooks/`: custom hooks for reveal, parallax, and Lenis integration.
- `providers/`: app-level composition for theme and smooth scroll.
- `lib/`: shared helpers, animation presets, and GSAP registration.
- `config/`: centralized static app config.

## Animation Setup

- Global GSAP plugin registration in `src/lib/gsap.ts`.
- Lenis + ScrollTrigger syncing in `src/providers/smooth-scroll-provider.tsx`.
- Scroll reveal utility via `src/hooks/use-scroll-reveal.ts` and `src/animations/scroll-reveal.tsx`.
- Parallax utility via `src/hooks/use-parallax.ts`.
- Framer fade/slide wrapper via `src/animations/fade-in.tsx`.

## UI Sections Included

- Navbar (with smooth-scroll section links)
- Hero
- About
- Projects
- Contact

## shadcn/ui Setup Readiness

- `components.json` configured with aliases and Tailwind CSS path.
- Utility primitives in `src/components/ui` (`button`, `card`) and `src/lib/utils.ts`.

## 3D Readiness

- `@react-three/fiber`, `three`, and `@react-three/drei` installed.
- Lazy-loaded demo component in `src/components/shared/r3f-ready.tsx`.

## Extension Workflow

1. Add a new feature section in `src/features/home/sections/`.
2. Animate with `FadeIn`, `ScrollReveal`, or custom GSAP hook.
3. Keep section config/content centralized in `src/config/site.ts`.
4. Promote repeated elements to `src/components/shared` or `src/components/ui`.

## Deployment

Build output is verified with:

```bash
npm run build
```

Deploy on Vercel or any Node-compatible hosting platform.
