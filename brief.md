# Project Brief — VectorShift Node Editor Assessment

## What we're building

A visual pipeline editor where users drag nodes onto a React Flow canvas, connect them via handles, configure node fields, and submit the graph to a FastAPI backend for validation.

The assessment has four deliverables:

1. Reusable node abstraction (replace duplicated node boilerplate)
2. Cohesive UI styling across toolbar, canvas, and nodes
3. Smart Text node (dynamic sizing + `{{variable}}` handle generation)
4. Frontend ↔ backend integration with DAG validation feedback

## Who it's for

**Primary audience:** VectorShift reviewers evaluating frontend architecture, UX judgment, and full-stack integration.

**Secondary audience:** Future you — the codebase should be easy to extend with new node types without copy-paste.

## Stack

| Layer      | Tech                                         |
|------------|----------------------------------------------|
| Frontend   | React, React Flow, JavaScript (TS-ready)     |
| Backend    | Python, FastAPI                              |
| Principles | Small diffs, no surprise dependencies, security-conscious API usage |

## UX principles

1. **Clarity** — Node purpose, inputs, and outputs obvious at a glance (title, labels, handle positions).
2. **Low friction** — Drag, drop, connect, submit without hunting for controls.
3. **Visual hierarchy** — Toolbar and canvas are distinct; selected/focused nodes are clearly highlighted.
4. **Consistency** — Shared spacing, typography, borders, and handle styling via one design layer.
5. **Feedback** — Pipeline submit returns readable success/error (node count, edge count, DAG yes/no).
6. **Accessibility (pragmatic)** — Sufficient contrast, focus states on inputs, keyboard-usable controls where React Flow allows.

## Success criteria (assessment-level)

- [ ] One abstraction powers all 4 starter nodes + 5 new demo nodes
- [ ] UI looks intentional, not default CRA
- [ ] Text node resizes and spawns handles for valid `{{variable}}` patterns
- [ ] Submit sends nodes/edges JSON; backend responds; frontend displays result
- [ ] No unnecessary dependencies; changes are reviewable in small PR-sized chunks

## Out of scope (unless expanded later)

- Auth, persistence, real LLM execution
- Production deployment
- Full TypeScript migration (unless explicitly chosen)
