from typing import Any

import networkx as nx
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

app = FastAPI(title="VectorShift Pipeline API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

MAX_NODES = 500
MAX_EDGES = 2000


class Pipeline(BaseModel):
    nodes: list[dict[str, Any]] = Field(default_factory=list)
    edges: list[dict[str, Any]] = Field(default_factory=list)


def is_dag(nodes: list[dict[str, Any]], edges: list[dict[str, Any]]) -> bool:
    graph = nx.DiGraph()
    for node in nodes:
        node_id = node.get("id")
        if node_id:
            graph.add_node(node_id)

    for edge in edges:
        source = edge.get("source")
        target = edge.get("target")
        if source and target and graph.has_node(source) and graph.has_node(target):
            graph.add_edge(source, target)

    try:
        return nx.is_directed_acyclic_graph(graph)
    except Exception:
        return False


@app.get("/")
def health_check():
    return {"status": "ok"}


@app.post("/pipelines/parse")
def parse_pipeline(pipeline: Pipeline):
    if len(pipeline.nodes) > MAX_NODES:
        raise HTTPException(status_code=422, detail="Too many nodes in pipeline")
    if len(pipeline.edges) > MAX_EDGES:
        raise HTTPException(status_code=422, detail="Too many edges in pipeline")

    return {
        "num_nodes": len(pipeline.nodes),
        "num_edges": len(pipeline.edges),
        "is_dag": is_dag(pipeline.nodes, pipeline.edges),
    }
