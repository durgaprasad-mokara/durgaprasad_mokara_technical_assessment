import { create } from 'zustand';
import {
  addEdge,
  applyNodeChanges,
  applyEdgeChanges,
  MarkerType,
} from 'reactflow';
import { getDefaultNodeData } from './nodes/nodeRegistry';

let nodeIdCounter = 0;

export const useStore = create((set, get) => ({
  nodes: [],
  edges: [],

  getNodeID: (type) => {
    nodeIdCounter += 1;
    return `${type}-${nodeIdCounter}`;
  },

  addNode: (type, position) => {
    const id = get().getNodeID(type);
    const newNode = {
      id,
      type,
      position,
      data: getDefaultNodeData(type),
    };
    set({ nodes: [...get().nodes, newNode] });
  },

  onNodesChange: (changes) => {
    set({ nodes: applyNodeChanges(changes, get().nodes) });
  },

  onEdgesChange: (changes) => {
    set({ edges: applyEdgeChanges(changes, get().edges) });
  },

  onConnect: (connection) => {
    set({
      edges: addEdge(
        {
          ...connection,
          type: 'smoothstep',
          animated: true,
          markerEnd: { type: MarkerType.Arrow, height: 20, width: 20 },
        },
        get().edges
      ),
    });
  },

  updateNodeField: (nodeId, fieldName, fieldValue) => {
    set({
      nodes: get().nodes.map((node) => {
        if (node.id !== nodeId) return node;
        return {
          ...node,
          data: { ...node.data, [fieldName]: fieldValue },
        };
      }),
    });
  },

  removeEdgesForHandles: (nodeId, validHandleIds) => {
    const validSet = new Set(validHandleIds);
    set({
      edges: get().edges.filter((edge) => {
        if (edge.target !== nodeId) return true;
        if (!edge.targetHandle) return true;
        return validSet.has(edge.targetHandle);
      }),
    });
  },
}));
