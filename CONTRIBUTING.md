# Contributing

Contributions are welcome.

## Scope

This project is currently an early product prototype. Useful contributions include:

- UI improvements for the virtual office view
- better request routing flows
- project management status models
- accessibility improvements
- documentation
- lightweight backend design proposals

## Local Setup

No install step is required.

Open `index.html` directly, or run:

```bash
python3 -m http.server 4173
```

## Pull Request Guidelines

- Keep changes focused.
- Explain the user-facing behavior change.
- Include screenshots for visual UI changes.
- Avoid adding dependencies unless the benefit is clear.
- Preserve the simple static prototype unless the project formally moves to an app framework.

## Design Principles

- The first screen should be the working relocation control room.
- 담당자 agents should make ownership obvious.
- Status should be visible without opening every request.
- Requesters should not need to understand the internal project structure.
- PMs should immediately see blockers, approvals, and overloaded owners.

