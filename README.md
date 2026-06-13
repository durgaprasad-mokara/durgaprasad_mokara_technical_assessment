# VectorShift Technical Assessment

A polished visual pipeline editor built with React, React Flow, Zustand, and FastAPI. This project demonstrates modern frontend state management, reusable node patterns, live DAG validation, and persistent pipeline storage.

## Tech Stack

- React.js
- JavaScript
- React Flow
- Zustand
- CSS
- Python
- FastAPI
- NetworkX
- Git / GitHub

## Project structure

```
frontend/      React app — node editor, toolbar, persistence, export/import
backend/       FastAPI API — pipeline parsing, validation, DAG detection
brief.md       Project brief and goals
plan.md        Implementation plan and feature breakdown
README.md      Project overview and setup instructions
```

## Key features

- **Visual pipeline editor**
  - Drag-and-drop nodes with custom input/output handles
  - Smooth edge rendering and flow layout
- **Reusable node system**
  - `BaseNode` + `createNode(config)` enables consistent node rendering
  - Custom node types share styling, actions, and data behavior
- **Dynamic text node support**
  - Auto-resizing textareas
  - Template variable detection using `{{variableName}}`
  - Dynamic input handles for detected variables
- **Graph validation**
  - Backend validates pipeline structure and detects cycles
  - `POST /pipelines/parse` returns node count, edge count, and DAG status
- **Flow persistence**
  - Automatic save to `localStorage`
  - Manual save, restore, and clear controls
  - JSON export/import for sharing pipeline definitions
- **Improved usability**
  - Delete selected nodes with `Delete` / `Backspace`
  - Double-click a node to remove it and its connected edges
  - Styled DAG status for quick visual feedback

## Available nodes

### Core

- Input
- Output
- LLM
- Text
- Filter
- Merge
- Transform
- HTTP Request
- Conditional
- Math
- API Request
- Delay
- Database

### Demo

- VDR Analysis
- IC Memo
- Portfolio Monitor
- Deal Scorer
- Doc Extractor
- Meeting Recorder
- LP Report
- Model Router
- Compliance Check

## Getting started

### Backend

```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
```

Open: http://127.0.0.1:8000

Swagger: http://127.0.0.1:8000/docs

### Frontend

```bash
cd frontend
npm install
npm start
```

Open: http://localhost:3000

## Using the app

1. Add nodes from the sidebar toolbar.
2. Connect node handles to build the pipeline graph.
3. Edit node content and configuration in the canvas.
4. Click **Submit Pipeline** to validate structure.
5. Review the result card for node count, edge count, and DAG status.
6. Use Save / Restore / Clear / Export / Import controls for persistence.

## API Endpoint

### `POST /pipelines/parse`

Request body example:

```json
{
  "nodes": [ ... ],
  "edges": [ ... ]
}
```

Response example:

```json
{
  "num_nodes": 8,
  "num_edges": 7,
  "is_dag": true
}
```

## Development notes

- Frontend nodes are defined in `frontend/src/nodes/nodeRegistry.js`
- Shared node UI behavior lives in `frontend/src/nodes/BaseNode.js`
- Global app state and persistence logic are handled in `frontend/src/store.js`
- The parser endpoint and DAG validation logic are implemented in `backend/main.py`
- Local flow persistence is stored under `vectorshift_flow` in browser `localStorage`

## Testing

### Frontend

```bash
cd frontend
npm test -- --watchAll=false --runInBand
```

### Backend

Test with `curl`, Postman, or any REST client against:

```bash
http://127.0.0.1:8000/pipelines/parse
```

## Notes

- Keep the backend running while using the frontend.
- The frontend expects the API at `http://localhost:8000`.
- This repository is optimized for local development and evaluation.
