# Design System Proposal

## Purpose
Create a cohesive, modern UI for the node editor with a polished no-code AI builder feel. The goal is a neutral, professional palette with subtle depth, strong contrast, and consistent node/card styling.

## Design Tokens

### Colors
- `--color-bg`: #0f172a (deep navy neutral)
- `--color-surface`: #ffffff (clean card surface)
- `--color-surface-muted`: #f8fafc (soft panel background)
- `--color-surface-alt`: #f1f5f9 (alternate surfaces)
- `--color-panel`: #111827 (dark canvas shell)
- `--color-border`: #d1d5db (muted border)
- `--color-border-strong`: #94a3b8 (strong divider)
- `--color-text`: #0f172a (high-contrast text)
- `--color-text-muted`: #475569 (secondary text)
- `--color-primary`: #4f46e5 (deep indigo)
- `--color-primary-soft`: #eef2ff (soft primary surface)
- `--color-secondary`: #0891b2 (teal accent)
- `--color-success`: #059669
- `--color-warning`: #d97706
- `--color-error`: #dc2626

### Typography
- `--font-sans`: "Segoe UI", system-ui, -apple-system, sans-serif
- `--font-mono`: "Cascadia Code", "Consolas", monospace
- `--text-base`: 1rem / 16px
- `--text-sm`: 0.875rem / 14px
- `--text-xs`: 0.8125rem / 13px
- `--font-weight-regular`: 400
- `--font-weight-medium`: 500
- `--font-weight-semibold`: 600
- `--font-weight-bold`: 700

### Spacing
- `--space-xs`: 4px
- `--space-sm`: 8px
- `--space-md`: 12px
- `--space-lg`: 16px
- `--space-xl`: 24px
- `--space-2xl`: 32px

### Radii
- `--radius-sm`: 8px
- `--radius-md`: 14px
- `--radius-lg`: 24px
- `--radius-pill`: 999px

### Shadows
- `--shadow-xs`: 0 1px 2px rgba(15, 23, 42, 0.08)
- `--shadow-sm`: 0 6px 18px rgba(15, 23, 42, 0.08)
- `--shadow-md`: 0 12px 36px rgba(15, 23, 42, 0.12)

## Component System

### Global Layout
- `App` shell uses a top header and main split between left toolbar and canvas.
- Toolbar is a surface panel with grouped sections and action zone.
- Canvas area is a dark, full-bleed panel with subtle grid/background.
- Use `fitView` and built-in React Flow controls.

### Toolbar / Controls
- Button style: solid primary for main action, soft variant for node buttons.
- Sections use uppercase captions, consistent spacing, and subtle separators.
- Keep interaction focus outlines visible.

### Node Cards
- All node types share a `base-node` card structure:
  - header with title + description
  - body with fields/controls
  - clear handle zones (input/output handles visible on card edges)
- Use consistent surface, padding, and border radius.
- Add selected, hover, and disabled states.
- Error state: border + subtle fill.

### Form Controls
- Inputs/selects/textarea use consistent backgrounds, subtle borders, and focus ring.
- Labels are small uppercase or medium text.
- Textareas for multi-line input and responsive width.

### Visual States
- Default: white surface, subtle border, low shadow.
- Hover: gentle lift and border deepens.
- Selected: indigo border + shadow.
- Error: red border + soft red surface.

## Implementation Approach

1. Update `frontend/src/index.css` with design tokens and global layout rules.
2. Refactor node wrapper styling in `frontend/src/nodes/BaseNode.js` and add shared classes.
3. Polish `frontend/src/App.js`, `frontend/src/toolbar.js`, and `frontend/src/ui.js` for layout and responsive behavior.
4. Add hover/focus states and edge-case spacing fixes.

## Notes
- The current codebase uses plain CSS and class names, so no Tailwind migration is required.
- This system is intentionally modest: one card style, one control style, one palette family.
- The canvas should remain readable on 13–15" laptop screens by avoiding large fixed widths and using responsive flex containers.
