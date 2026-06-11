import { useCallback } from 'react';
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

  const isValidConnection = useCallback((connection) => {
    return connection.source !== connection.target;
  }, []);

  return (
    <div className="pipeline-ui">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        isValidConnection={isValidConnection}
        nodeTypes={nodeTypes}
        fitView
        proOptions={{ hideAttribution: true }}
      >
        <Background gap={20} size={1} color="#334155" />
        <Controls />
        <MiniMap
          nodeStrokeWidth={3}
          maskColor="rgba(15, 23, 42, 0.6)"
          style={{ background: '#0f172a' }}
        />
      </ReactFlow>
    </div>
  );
}
