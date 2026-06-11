import { useStore } from './store';
import { getToolbarSections } from './nodes/nodeRegistry';
import { SubmitButton } from './submit';

export function PipelineToolbar() {
  const addNode = useStore((state) => state.addNode);
  const sections = getToolbarSections();

  const handleAddNode = (type) => {
    const x = 120 + Math.random() * 280;
    const y = 80 + Math.random() * 280;
    addNode(type, { x, y });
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
      </div>
    </aside>
  );
}
