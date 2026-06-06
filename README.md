# MoveOps Room

MoveOps Room is an open-source prototype for managing office relocation projects through a visual agent workspace.

Instead of scattering relocation requests across chats, spreadsheets, and meetings, the product presents a virtual project office. Team members click the right 담당자 agent, submit requests, and track status. Project leads get a single control room view for blockers, ownership, approvals, and progress.

## Why This Exists

Office relocation projects usually involve many parallel decisions:

- seating plans
- meeting rooms
- interior work
- IT and network setup
- purchasing and contracts
- internal communication
- asset movement
- approval workflows

The hard part is not collecting opinions. The hard part is keeping ownership, status, conflicts, and decisions visible.

## Prototype

Open `index.html` in a browser for the UI-only prototype, or run the included server when Dooray notifications are needed.

The current prototype includes:

- requester-facing progress summary
- interactive virtual office layout
- 담당자 agent cards
- request submission panel
- project lead overview
- blocker and approval indicators
- in-browser request log

No build step is required.

## Project Structure

```text
moveops-room/
  index.html
  src/
    app.js
    styles.css
  docs/
    product-brief.md
    roadmap.md
  CONTRIBUTING.md
  LICENSE
```

## Product Direction

The long-term direction is a project operations layer for workplace change:

- request intake by 담당자 agent
- automatic classification and routing
- requester-visible progress tracking
- status synchronization between requesters, owners, and PMs
- decision log
- floor-plan-aware requirement mapping
- AI-assisted conflict detection
- executive summary generation

## Open-Source Reference

The spatial office direction references the MIT-licensed Claw3D project by Luke The Dev:

- `https://github.com/iamlukethedev/Claw3D`

Claw3D is a full Next.js and React Three Fiber application. MoveOps Room keeps a lightweight dependency-free implementation, but follows the same product pattern of making agent state visible through place, movement, desks, and live activity cues.

## Development

This version is intentionally dependency-free.

For UI-only use:

```bash
open index.html
```

For a local web server with request notification support:

```bash
cp .env.example .env.local
npm start
```

Then open:

```text
http://localhost:4173
```

Set `DOORAY_WEBHOOK_URL` in `.env.local` to the Incoming Webhook URL of the Dooray room. Submitted requests are sent through the server as:

```text
@김진광 (요청사항)
```

The webhook URL is intentionally kept server-side and is ignored by git through `.env.local`.

## License

MIT License. See `LICENSE`.
