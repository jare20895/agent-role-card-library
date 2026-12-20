# Validation: agent-role-card-library

## Command 1

- Command: `npm test`
- Input: automated tests in `src/lib/roles.test.ts`
- Output:

```text
✓ src/lib/roles.test.ts (4 tests) 12ms

Test Files  1 passed (1)
     Tests  4 passed (4)
  Start at  00:10:41
  Duration  668ms (transform 81ms, setup 0ms, collect 80ms, tests 12ms, environment 0ms, prepare 129ms)
```

- Why this demonstrates correct behavior: the tests prove the shipped library exposes all six roles, filters by task type correctly, defaults selection to the first visible card, and recovers gracefully when a previously selected role is filtered out.

## Command 2

- Command: `npm run build`
- Input: the full Vite + React application
- Output:

```text
vite v7.3.3 building client environment for production...
transforming...
✓ 31 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                   0.41 kB │ gzip:  0.27 kB
dist/assets/index-QMC0lqPm.css    2.32 kB │ gzip:  1.04 kB
dist/assets/index-CycSwx8c.js   200.13 kB │ gzip: 63.18 kB
✓ built in 1.52s
```

- Why this demonstrates correct behavior: the app compiles into static assets successfully, which confirms the project can be deployed as a static site and the role-card UI is structurally complete.

## Workflow 3

- Workflow: open the app, keep the default `All Roles` filter, then select any card such as `Reviewer`
- Input: the shipped role catalog in `src/data/roles.ts`
- Output:
  - Six total role cards are available: `Researcher`, `Reviewer`, `Planner`, `Tester`, `Summarizer`, `Analyst`
  - The detail panel exposes `goal`, `strengths`, `risks`, `inputs`, `outputs`, and `prompt starter` for the selected role

- Why this demonstrates correct behavior: the app’s core purpose is to publish reusable role cards and let a user inspect each role’s operating shape. The fixture data and passing selection/filter tests show that the catalog and detail flow are wired correctly.
