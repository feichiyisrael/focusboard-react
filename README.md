# FocusBoard

FocusBoard is a small React task-management dashboard for organizing personal work items by status and priority.

## Stack

- React 18
- Vite
- Vitest + Testing Library
- Node.js 20
- npm

## Development

```bash
npm ci
npm run dev
```

## Verification

```bash
npm test
npm run build
```

## Project conventions

- Keep task data in `src/data.js`.
- Keep reusable task UI in `src/components/`.
- Keep application state in `src/App.jsx` unless it belongs to a smaller component.
- Prefer derived values during render over effects that mirror state.

- docs: clarify local development workflow

- test: add keyboard-oriented interaction guidance

- docs: document task filtering semantics

- docs: document selection semantics

## Accessibility

Task controls use native buttons and checkboxes so keyboard interaction follows browser semantics.

## Search behavior

Search matches task titles and owners without changing the underlying task collection.

## Filtering behavior

Status filters only change which tasks are visible.

## Selection behavior

Selection is identified by stable task IDs rather than rendered positions.
Task cards use stable IDs for React keys and selection.
The task list keeps visible ordering deterministic.
No generated assets or machine-specific files belong in the repository.
The application uses one root React package and npm as its package manager.
Verification should be run with Node 20 before submission.
Baseline commit history intentionally preserves incremental project development.
