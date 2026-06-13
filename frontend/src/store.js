import { create } from 'zustand';
import {
  addEdge,
  applyNodeChanges,
  applyEdgeChanges,
  MarkerType,
} from 'reactflow';
import { getDefaultNodeData } from './nodes/nodeRegistry';

const STORAGE_KEY = 'vectorshift_flow';

const createNodeId = (type) => `${type}-${Math.random().toString(36).slice(2, 9)}`;

const getSavedFlow = () => {
  if (typeof window === 'undefined') return null;
  const saved = window.localStorage.getItem(STORAGE_KEY);
  if (!saved) return null;
  try {
    const parsed = JSON.parse(saved);
    return {
      nodes: Array.isArray(parsed.nodes) ? parsed.nodes : [],
      edges: Array.isArray(parsed.edges) ? parsed.edges : [],
    };
  } catch {
    return null;
  }
};

const defaultFlow = {
  nodes: [
    {
      id: 'customInput-default',
      type: 'customInput',
      position: { x: 0, y: 0 },
      data: getDefaultNodeData('customInput'),
    },
    {
      id: 'customOutput-default',
      type: 'customOutput',
      position: { x: 300, y: 0 },
      data: getDefaultNodeData('customOutput'),
    },
  ],
  edges: [
    {
      id: 'default-edge-1',
      source: 'customInput-default',
      target: 'customOutput-default',
      type: 'smoothstep',
      animated: true,
      markerEnd: { type: MarkerType.Arrow, height: 20, width: 20 },
    },
  ],
};

const initialFlow = getSavedFlow() || defaultFlow;

export const useStore = create((set, get) => ({
  nodes: initialFlow.nodes,
  edges: initialFlow.edges,

  getNodeID: (type) => createNodeId(type),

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

  // Remove edges that target a node but whose targetHandle is not in the valid set
  removeEdgesForHandles: (nodeId, validHandleIds) => {
    const validSet = new Set(validHandleIds || []);
    set({
      edges: get().edges.filter((edge) => {
        if (edge.target !== nodeId) return true;
        if (!edge.targetHandle) return true;
        return validSet.has(edge.targetHandle);
      }),
    });
  },

  deleteNodes: (nodeIds) => {
    const nodeIdSet = new Set(nodeIds);
    set({
      nodes: get().nodes.filter((node) => !nodeIdSet.has(node.id)),
      edges: get().edges.filter(
        (edge) => !nodeIdSet.has(edge.source) && !nodeIdSet.has(edge.target)
      ),
    });
  },

  // Remove one or more edges by id without touching nodes
  deleteEdges: (edgeIds) => {
    const edgeIdSet = new Set(edgeIds);
    set({
      edges: get().edges.filter((edge) => !edgeIdSet.has(edge.id)),
    });
  },

  // Delete a single edge
  deleteEdge: (edgeId) => {
    get().deleteEdges([edgeId]);
  },

  // Delete all currently selected edges
  deleteSelectedEdges: () => {
    const selectedEdgeIds = get()
      .edges.filter((edge) => edge.selected)
      .map((e) => e.id);
    if (selectedEdgeIds.length === 0) return;
    get().deleteEdges(selectedEdgeIds);
  },

  deleteSelectedNodes: () => {
    const selectedIds = get().nodes.filter((node) => node.selected).map((node) => node.id);
    if (selectedIds.length === 0) return;
    get().deleteNodes(selectedIds);
  },

  deleteNode: (nodeId) => {
    get().deleteNodes([nodeId]);
  },

  saveFlow: () => {
    if (typeof window === 'undefined') return;
    const flow = { nodes: get().nodes, edges: get().edges };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(flow));
  },

  restoreFlow: () => {
    const saved = getSavedFlow();
    if (saved && saved.nodes.length > 0) {
      set({ nodes: saved.nodes, edges: saved.edges });
      return;
    }
    set({ nodes: defaultFlow.nodes, edges: defaultFlow.edges });
  },

  clearFlow: () => {
    if (typeof window !== 'undefined') {
      window.localStorage.removeItem(STORAGE_KEY);
    }
    set({ nodes: [], edges: [] });
  },

  importFlow: (flow) => {
    const nodes = Array.isArray(flow.nodes) ? flow.nodes : [];
    const edges = Array.isArray(flow.edges) ? flow.edges : [];
    set({ nodes, edges });
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ nodes, edges }));
    }
  },
}));
