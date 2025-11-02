
# Physiotherapy Progress Tracker

Mobile-first mock interface for tracking physiotherapy progress, powered by Vite + React. The UI mirrors the original Figma exploration (https://www.figma.com/design/jAIQIbCBefvXeTKAjm6sgl/Physiotherapy-Progress-Tracker) and includes additional mock flows such as AI voice check-ins, accountability partners, and scheduled reminder calls.

## Quick Start

```bash
npm install         # install dependencies
npm run dev         # start Vite dev server (defaults to http://127.0.0.1:5173)
npm run build       # optional: produce a production bundle
```

We recommend using the latest LTS version of Node (≥18).

## Project Structure

```
src/
  App.tsx                 # main shell + navigation
  components/             # feature modules + shared UI wrappers
  data/mockData.ts        # static mock exercise/session data
  styles/designLanguage.ts# central design tokens & guidance
  index.css               # Tailwind-style utility layer tweaks
  main.tsx                # React bootstrap entry
```

Key feature components:

- `AICompanion.tsx`: mock “voice chat” check-in that can boost progress metrics.
- `AccountabilityPartner.tsx`: invite partners via email with confirmation modal.
- `ScheduleReminder.tsx`: schedule weekly reminder calls via day picker + time input.
- `ProgressMilestones.tsx` + `WorkoutView.tsx`: progress overview and workout flow.

## Design Language (Read First Before Editing UI)

The project codifies its visual system in `src/styles/designLanguage.ts`. It exposes palette, typography, spacing, and component tokens to keep new mocks visually consistent.

Guidelines:

- Gradient hero cards use the cool blue → violet gradient defined in `designTokens.palette.primaryGradient`.
- All cards should have 16px corner radius, subtle shadow `designTokens.shadow.card`, and 16–20px padding.
- Typography: greet/hero text 30–32 bold, section headers 20–22 semibold, body 16 regular, meta 14 medium.
- Buttons follow the pill height (48px) + radius tokens inside `designTokens.button`.
- Progress segments use gradient fill for completed steps; see `ProgressMilestones.tsx` for reference.

If you add new UI, import from `designLanguage` or match the documented tokens—this keeps future iterations coherent.

## Mock Data & State

All data is in-memory mock content (`src/data/mockData.ts`). We avoid network calls so the prototype remains stateless. Feel free to add new mock generators, but keep them deterministic for predictable demos.

## Working With Git

- A `.gitignore` is included (Node builds, logs, editor cruft). Please keep dependencies out of source control.
- Branch off `main`, commit descriptive summaries, and open PRs for review (even in mock repos it keeps history clean).
- Run `npm run build` before pushing if you touch tooling—it ensures Vite still compiles.

## Guidance for Future Cursor / AI Agents

1. **Respect the design tokens**: import from `src/styles/designLanguage.ts` rather than hardcoding colors/spacings.
2. **Copy tone**: keep microcopy short, encouraging, and supportive (the audience is recovering patients).
3. **Add features modularly**: create new components under `src/components/` and route them via `App.tsx` or existing navigation patterns.
4. **Keep data local**: if you need mock data, extend `src/data/mockData.ts` or define in-component constants; avoid real API calls unless explicitly required.
5. **Testing**: lightweight manual testing is fine—verify flows in the browser after running `npm run dev`. Automated tests aren’t set up yet.
6. **Accessibility**: maintain ≥44px touch targets and WCAG AA contrast (see tokens for colors).
7. **Document changes**: update this README with any new flows, scripts, or architectural decisions so subsequent agents pick up context quickly.

## What’s Next?

Ideas worth exploring:

- Persist mock state (e.g., selected reminder time) using local storage.
- Add analytics charts under the “Your Progress” section using the existing design tokens.
- Expand the AI voice modal with richer prompts, transcripts, or audio feedback mocks.

Enjoy building! If you’re a future Cursor agent, the sections above should give you a reliable map for extending the prototype. 🎯
  