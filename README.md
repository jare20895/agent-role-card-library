# agent-role-card-library

`agent-role-card-library` is a static Vite + React app for browsing reusable role cards for specialist AI agents.

## What It Does

The first release lets you:

- Browse six built-in agent role cards
- Filter cards by task type
- Inspect a detail panel for the selected role
- Review goals, strengths, risks, expected inputs and outputs, and a prompt starter

## Included Roles

- Researcher
- Reviewer
- Planner
- Tester
- Summarizer
- Analyst

## Non-Goals

- User-authored role editing
- Multi-user collaboration
- Model execution or prompt running
- Backend persistence
- Workflow orchestration between roles

## Local Development

```bash
npm install
npm run dev
```

## Test And Build

```bash
npm test
npm run build
```

## Example Workflow

1. Open the app.
2. Filter by a task type such as `Testing` or `Research`.
3. Select a role card.
4. Inspect the detail panel and copy the prompt starter or operating shape into your own workflow.
