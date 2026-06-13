import { useRef } from 'react';
import { useStore } from './store';
import { getToolbarSections } from './nodes/nodeRegistry';
import { SubmitButton } from './submit';

export function PipelineToolbar() {
  const addNode = useStore((state) => state.addNode);
  const nodes = useStore((state) => state.nodes);
  const edges = useStore((state) => state.edges);
  const saveFlow = useStore((state) => state.saveFlow);
  const restoreFlow = useStore((state) => state.restoreFlow);
  const clearFlow = useStore((state) => state.clearFlow);
  const importFlow = useStore((state) => state.importFlow);
  const sections = getToolbarSections();
  const fileInputRef = useRef(null);

  const handleAddNode = (type) => {
    const x = 120 + Math.random() * 280;
    const y = 80 + Math.random() * 280;
    addNode(type, { x, y });
  };

  const handleExport = () => {
    const data = JSON.stringify({ nodes, edges }, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'vectorshift-flow.json';
    anchor.click();
    URL.revokeObjectURL(url);
  };

  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  const handleImportFile = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const json = JSON.parse(reader.result || '{}');
        if (json && Array.isArray(json.nodes) && Array.isArray(json.edges)) {
          importFlow(json);
        }
      } catch {
        // ignore invalid JSON
      }
    };
    reader.readAsText(file);
    event.target.value = '';
  };

  return (
    <aside className="toolbar">
      {sections.map((section) => (
        <div key={section.label} className="toolbar-section">
          <h2>{section.label}</h2>
          {section.nodes.map((node) => (
            <button
              key={node.type}
              type="button"
              className="toolbar-node"
              onClick={() => handleAddNode(node.type)}
            >
              {node.title}
            </button>
          ))}
        </div>
      ))}

      <div className="toolbar-actions">
        <SubmitButton />
        <button type="button" className="btn-secondary" onClick={saveFlow}>
          Save Flow
        </button>
        <button type="button" className="btn-secondary" onClick={restoreFlow}>
          Restore Flow
        </button>
        <button type="button" className="btn-secondary" onClick={clearFlow}>
          Clear Flow
        </button>
        <button type="button" className="btn-secondary" onClick={handleExport}>
          Export JSON
        </button>
        <button type="button" className="btn-secondary" onClick={handleImportClick}>
          Import JSON
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept="application/json"
          style={{ display: 'none' }}
          onChange={handleImportFile}
        />
      </div>
    </aside>
  );
}
