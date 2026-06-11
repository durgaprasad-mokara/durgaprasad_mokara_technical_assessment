# VectorShift Technical Assessment

A visual pipeline editor built with React, React Flow, and FastAPI. The frontend provides reusable node abstractions, dynamic text nodes with variable detection, and a toolbar-driven node palette. The backend validates pipeline structure and detects DAG cycles.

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
frontend/      React app — node editor, toolbar, submit flow
backend/       FastAPI API — pipeline parse, validation, DAG detection
brief.md       Project brief
plan.md        Implementation plan and feature breakdown
README.md      Project overview and setup instructions
```

## Key features

- **Reusable node abstraction**
  - `BaseNode` + `createNode(config)` powers node rendering and shared inputs/outputs
- **Dynamic text node**
  - Automatic textarea resizing
  - `{{variableName}}` detection
  - Dynamic input handles for template variables
- **Custom node library**
  - Input, Output, LLM, Text
  - Filter, Merge, Transform, HTTP Request, Conditional
  - Math, API Request, Delay, Database
- **Backend pipeline validation**
  - `POST /pipelines/parse` accepts nodes and edges
  - Returns `num_nodes`, `num_edges`, `is_dag`
  - Uses NetworkX to determine if the graph is acyclic
- **Frontend/backend integration**
  - Submit button sends live graph state to the API
  - Response is rendered in the UI

## Available nodes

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

## Run locally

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

1. Add nodes from the toolbar.
2. Drag connections between output and input handles.
3. Enter text and fields in each node.
4. Click **Submit Pipeline**.
5. The backend response displays node count, edge count, and DAG status.

## API Endpoint

`POST /pipelines/parse`

Request body:

```json
{
  "nodes": [ ... ],
  "edges": [ ... ]
}
```

Response:

```json
{
  "num_nodes": 8,
  "num_edges": 7,
  "is_dag": true
}
```

## Development notes

- Frontend node metadata lives in `frontend/src/nodes/nodeRegistry.js`
- New nodes can be added by creating a config file in `frontend/src/nodes/` and exporting a component via `createNode`
- Shared node UI is implemented in `frontend/src/nodes/BaseNode.js`
- Application state is managed by Zustand in `frontend/src/store.js`
- Backend DAG validation is implemented in `backend/main.py`

## Testing

### Frontend

```bash
cd frontend
npm test -- --watchAll=false --runInBand
```

### Backend

Use the API directly or with `curl` / Postman against `http://127.0.0.1:8000/pipelines/parse`

## Notes

- Ensure the backend is running before submitting pipelines from the frontend
- The frontend expects the backend at `http://localhost:8000`
- The app is designed for local development and assessment validation
