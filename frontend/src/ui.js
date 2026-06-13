import { useCallback, useEffect, useState, useRef } from 'react';
import ReactFlow, { Background, Controls, MiniMap } from 'reactflow';
import 'reactflow/dist/style.css';
import { useStore } from './store';
import { nodeTypes } from './nodes/nodeRegistry';

export function PipelineUI() {
  const nodes = useStore((state) => state.nodes);
  const edges = useStore((state) => state.edges);
  const onNodesChange = useStore((state) => state.onNodesChange);
  const onEdgesChange = useStore((state) => state.onEdgesChange);
  const onConnect = useStore((state) => state.onConnect);
  const deleteSelectedNodes = useStore((state) => state.deleteSelectedNodes);
  const deleteNode = useStore((state) => state.deleteNode);
  const deleteSelectedEdges = useStore((state) => state.deleteSelectedEdges);
  const deleteEdge = useStore((state) => state.deleteEdge);
  const saveFlow = useStore((state) => state.saveFlow);

  const [edgeMenu, setEdgeMenu] = useState({ visible: false, x: 0, y: 0, edgeId: null });
  const menuRef = useRef(null);

  useEffect(() => {
    saveFlow();
  }, [nodes, edges, saveFlow]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key !== 'Delete' && event.key !== 'Backspace') return;
      const target = event.target;
      if (
        !target ||
        ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName) ||
        target.isContentEditable
      ) {
        return;
      }
      event.preventDefault();
      deleteSelectedNodes();
      deleteSelectedEdges();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [deleteSelectedNodes, deleteSelectedEdges]);

  useEffect(() => {
    const handleClick = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setEdgeMenu({ visible: false, x: 0, y: 0, edgeId: null });
      }
    };
    const handleEsc = (e) => {
      if (e.key === 'Escape') setEdgeMenu({ visible: false, x: 0, y: 0, edgeId: null });
    };
    window.addEventListener('click', handleClick);
    window.addEventListener('keydown', handleEsc);
    return () => {
      window.removeEventListener('click', handleClick);
      window.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const isValidConnection = useCallback((connection) => connection.source !== connection.target, []);

  return (
    <div className="pipeline-ui">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onNodeDoubleClick={(_, node) => deleteNode(node.id)}
        onEdgeDoubleClick={(_, edge) => deleteEdge(edge.id)}
        onEdgeContextMenu={(event, edge) => {
          event.preventDefault();
          setEdgeMenu({ visible: true, x: event.clientX, y: event.clientY, edgeId: edge.id });
        }}
        isValidConnection={isValidConnection}
        nodeTypes={nodeTypes}
        fitView
        proOptions={{ hideAttribution: true }}
        defaultEdgeOptions={{
          style: {
            stroke: '#94a3b8',
            strokeWidth: 2,
            strokeDasharray: '5 5',
          },
          zIndex: 1000,
        }}
      >
        <Background gap={20} size={1} color="#334155" />
        <Controls />
        <MiniMap nodeStrokeWidth={3} maskColor="rgba(15, 23, 42, 0.6)" style={{ background: '#0f172a' }} />
      </ReactFlow>
      {edgeMenu.visible && (
        <div
          ref={menuRef}
          className="edge-context-menu"
          style={{ left: edgeMenu.x, top: edgeMenu.y, position: 'fixed' }}
        >
          <button
            type="button"
            className="edge-context-item"
            onClick={() => {
              if (edgeMenu.edgeId) deleteEdge(edgeMenu.edgeId);
              setEdgeMenu({ visible: false, x: 0, y: 0, edgeId: null });
            }}
          >
            Delete Edge
          </button>
        </div>
      )}
    </div>
  );
}
