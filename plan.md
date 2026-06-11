# Implementation Plan — VectorShift Assessment

> Execute in order. Each phase ends with a working app you can demo.

---

## Phase 1: Node abstraction

**Goal:** One config-driven pattern replaces per-node duplication; adding a node is mostly declarative.

### Tasks

1. **Audit** — Map shared vs unique across `frontend/src/nodes/` (layout, handles, fields, store wiring).
2. **Design** — Propose `BaseNode` + `createNode(config)` (or equivalent):
   - `id`, `title`, `description?`
   - `inputs[]` / `outputs[]` (handle id, label, position)
   - `fields[]` (text, select, textarea, etc.)
   - Optional `renderBody` escape hatch for odd nodes
3. **Refactor incrementally** — Migrate Input → Output → LLM → Text one at a time; verify canvas after each.
4. **Registry** — Central `nodeTypes` map + toolbar entries driven from config.
5. **Five demo nodes** — e.g. Filter, Merge, Transform, HTTP Request, Conditional to prove config-only additions.

### Done when

- All 4 original nodes use the abstraction; no duplicated shell/handle boilerplate.
- 5 new nodes exist, registered in toolbar, draggable and connectable.
- New node ≈ one small config file + optional custom body (< ~50 lines typical).

### Risks

| Risk | Mitigation |
|------|------------|
| Over-abstraction (hard to read configs) | Keep `BaseNode` dumb; use escape hatch for Text node complexity |
| Breaking React Flow `nodeTypes` | Migrate one node at a time; smoke-test drag/connect after each |
| Store coupling | Pass `id` + `data` + update helpers through a thin interface |

---

## Phase 2: Styling & design system

**Goal:** Cohesive, professional UI without one-off inline styles per node.

### Tasks

1. **Tokens** — Define CSS variables: color, radius, shadow, spacing, font sizes.
2. **Base layout** — Style app shell: toolbar, canvas background, minimap/controls if present.
3. **Node chrome** — `BaseNode` owns card style, header, handle dots, selected/hover states.
4. **Form controls** — Unified input/select/textarea styles inside nodes.
5. **Toolbar** — Clear node palette grouping; consistent button affordances.
6. **Polish** — Empty-state hint, subtle grid/snap alignment with React Flow defaults.

### Done when

- All nodes share one visual language (no copy-pasted style blocks).
- Toolbar + canvas + nodes feel like one product.
- Readable on 1280px+; no clipped labels on standard node sizes.

### Risks

| Risk | Mitigation |
|------|------------|
| New CSS framework dependency | Use existing stack first; ask before adding Tailwind/etc. |
| Style regressions during Part 3 | Style `BaseNode` only; Text node extends via layout hooks |
| React Flow handle positioning | Test left/right/top/bottom handles after global style changes |

---

## Phase 3: Text node logic

**Goal:** Text node behaves like a mini template editor with dynamic IO.

### Tasks

1. **Dynamic resize** — Grow width/height with content (textarea `onChange` + measured dimensions or row/col heuristic).
2. **Variable parse** — Regex for `{{ variableName }}` (valid JS identifier rules); debounce if needed.
3. **Dynamic handles** — Sync parsed variables → left-side input handles (stable ids per variable).
4. **Edge hygiene** — Remove or invalidate edges when a variable handle disappears (React Flow `edges` filter).
5. **UX** — Placeholder hint: `Use {{name}} for inputs`; optional invalid-syntax subtle warning.

### Done when

- Typing long text expands the node appropriately.
- `Hello {{user}}` creates a `user` input handle; removing it removes the handle.
- Existing Text node output handle still works; LLM/other nodes can connect.

### Risks

| Risk | Mitigation |
|------|------------|
| Handle flicker on every keystroke | Parse on blur or debounce 150–300ms |
| Orphan edges | Central `onNodesChange` / text `data` effect to prune bad edges |
| Regex false positives | Restrict to `{{ word }}` pattern per assessment spec |

---

## Phase 4: Backend integration & DAG check

**Goal:** Submit pipeline JSON; backend validates structure; frontend shows result.

### Tasks

1. **Payload shape** — Serialize React Flow `nodes` + `edges` (id, type, position, data; edge source/target/handles).
2. **API client** — `POST /pipelines/parse` (or starter endpoint); handle loading/error states.
3. **Backend** — Ensure FastAPI parses body, counts nodes/edges, runs DAG check (NetworkX or Kahn's algorithm).
4. **CORS** — Allow `localhost:3000` (or CRA port) during dev.
5. **UI feedback** — Submit button on toolbar; display `{ num_nodes, num_edges, is_dag }` clearly.
6. **Security basics** — Validate payload types/size limits; no `eval`; sanitize displayed backend messages.

### Done when

- Click Submit → network request → user sees counts + DAG boolean.
- Cycle graph returns `is_dag: false`; acyclic graph returns `true`.
- Errors (backend down, 422) show a friendly message, not a silent fail.

### Risks

| Risk | Mitigation |
|------|------------|
| CORS blocks local dev | Configure FastAPI `CORSMiddleware` early |
| DAG lib not in requirements | Add networkx only if already expected; else implement simple cycle detection |
| Mismatched JSON schema | Log payload once; align with `backend/main.py` contract first |

---

## Suggested execution order

| Step | Trigger            | Output                              |
|------|--------------------|-------------------------------------|
| 1    | Sync starter repo  | Baseline audit                      |
| 2    | `node abstraction` | BaseNode proposal → approval → refactor |
| 3    | Styling pass       | Visual consistency                  |
| 4    | Text node          | Dynamic handles                     |
| 5    | Backend wire-up    | End-to-end submit                   |

## Definition of done (whole project)

- Demo: build a 3–4 node pipeline, submit, show DAG result.
- Code is navigable: `nodes/`, `components/`, `store/`, `backend/main.py` each have a clear role.
- `brief.md` + `plan.md` updated if scope shifted during implementation.
