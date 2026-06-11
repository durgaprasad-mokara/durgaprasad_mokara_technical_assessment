import { useCallback, useEffect, useMemo, useRef } from 'react';
import { Handle, Position } from 'reactflow';
import { useStore } from '../store';
import { parseVariables } from './parseVariables';

const MIN_WIDTH = 220;
const MIN_HEIGHT = 120;

export function TextNode({ id, data, selected }) {
  const updateNodeField = useStore((state) => state.updateNodeField);
  const removeEdgesForHandles = useStore((state) => state.removeEdgesForHandles);
  const textareaRef = useRef(null);

  const text = data.text || '';
  const variables = useMemo(() => parseVariables(text), [text]);

  const resizeNode = useCallback(() => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    textarea.style.height = 'auto';
    const contentHeight = textarea.scrollHeight;
    textarea.style.height = `${contentHeight}px`;

    const nodeEl = textarea.closest('.text-node');
    if (nodeEl) {
      const width = Math.max(MIN_WIDTH, Math.min(420, textarea.value.length * 6 + 80));
      nodeEl.style.width = `${width}px`;
      nodeEl.style.minHeight = `${Math.max(MIN_HEIGHT, contentHeight + 100)}px`;
    }
  }, []);

  useEffect(() => {
    resizeNode();
  }, [text, resizeNode]);

  useEffect(() => {
    const handleIds = variables.map((name) => `var-${name}`);
    removeEdgesForHandles(id, handleIds);
  }, [id, variables, removeEdgesForHandles]);

  const handleChange = (event) => {
    updateNodeField(id, 'text', event.target.value);
  };

  return (
    <div className={`base-node text-node ${selected ? 'selected' : ''}`}>
      {variables.map((name, index) => (
        <Handle
          key={name}
          type="target"
          position={Position.Left}
          id={`var-${name}`}
          style={{ top: `${((index + 1) / (variables.length + 1)) * 100}%` }}
          title={name}
        />
      ))}

      <div className="base-node__header">
        <h3 className="base-node__title">Text</h3>
        <p className="base-node__description">Template with {'{{variables}}'}</p>
      </div>

      <div className="base-node__body">
        <div className="base-node__field">
          <label>Content</label>
          <textarea
            ref={textareaRef}
            value={text}
            rows={3}
            placeholder="Hello {{name}}, welcome!"
            onChange={handleChange}
          />
        </div>
        <p className="text-node__hint">
          {variables.length > 0
            ? `Inputs: ${variables.join(', ')}`
            : 'Use {{variableName}} to add input handles'}
        </p>
      </div>

      <Handle type="source" position={Position.Right} id="output" title="Output" />
    </div>
  );
}
