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

Open `index.html` in a browser.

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

## Development

This first version is intentionally dependency-free.

```bash
open index.html
```

For a local web server:

```bash
python3 -m http.server 4173
```

Then open:

```text
http://localhost:4173
```

## License

MIT License. See `LICENSE`.
