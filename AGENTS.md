<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Portfolio Project Guidelines

## Project Identity

This is the personal portfolio of Alex Hunter, an independent problem solver and software engineer.

The portfolio communicates that software engineering is a tool for solving meaningful problems, not simply writing code.

## Design Philosophy

The experience should combine three qualities:

- Wonder: visually interesting, unexpected and artistic.
- Calm: understated elegance, sophistication and restraint.
- Curiosity: encourage visitors to explore and discover.

The overall experience should feel like entering a carefully designed creative environment or digital exhibition.

## Visual Direction

- Premium, editorial and minimalist.
- Dark espresso/charcoal backgrounds.
- Warm cream typography.
- Restrained copper and burnt-orange accents.
- Instrument Serif for display typography.
- Manrope for body typography.
- Geist Mono for technical details.
- Generous negative space.
- Thoughtful typography and visual hierarchy.

Avoid generic AI-generated portfolio aesthetics, excessive gradients, decorative blobs, floating spheres and unnecessary visual elements.

## Existing Design Decisions

- The homepage hero has already been designed and implemented.
- The hero features the headline "I solve real problems with technology."
- The animated copper ribbon is a signature visual element.
- The ribbon is implemented using custom Three.js shaders.
- Preserve the existing ribbon implementation unless explicitly asked to modify it.
- Do not redesign approved sections without permission.

## Development Guidelines

- Use the existing Next.js App Router architecture.
- Use JavaScript, React and Tailwind CSS.
- Reuse existing components where appropriate.
- Keep components modular and maintainable.
- Avoid unnecessary dependencies.
- Ensure responsive behaviour.
- Prioritise accessibility and performance.
- Do not introduce arbitrary design changes.
- Before modifying code, inspect the relevant existing components.
- Make focused changes rather than rewriting entire files.
- Preserve existing working functionality.

## Collaboration Guidelines

Before implementing a requested feature:

1. Understand the intended design and behaviour.
2. Inspect the relevant existing files.
3. Explain any important implementation decisions.
4. Implement only what was requested.
5. Report the files changed and any relevant issues.

Do not modify files unrelated to the requested task.
