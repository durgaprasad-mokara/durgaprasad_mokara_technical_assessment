import { Handle, Position } from 'reactflow';
import { useStore } from '../store';

const POSITION_MAP = {
  left: Position.Left,
  right: Position.Right,
  top: Position.Top,
  bottom: Position.Bottom,
};

function renderField(field, nodeId, data, updateNodeField) {
  const value = data[field.name] ?? field.defaultValue ?? '';

  if (field.type === 'select') {
    return (
      <select
        value={value}
        onChange={(e) => updateNodeField(nodeId, field.name, e.target.value)}
      >
        {field.options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    );
  }

  if (field.type === 'textarea') {
    return (
      <textarea
        value={value}
        rows={field.rows || 3}
        placeholder={field.placeholder}
        onChange={(e) => updateNodeField(nodeId, field.name, e.target.value)}
      />
    );
  }

  return (
    <input
      type="text"
      value={value}
      placeholder={field.placeholder}
      onChange={(e) => updateNodeField(nodeId, field.name, e.target.value)}
    />
  );
}

export function BaseNode({ id, data, config, selected, children }) {
  const updateNodeField = useStore((state) => state.updateNodeField);
  const inputs = config.inputs || [];
  const outputs = config.outputs || [];
  const fields = config.fields || [];

  return (
    <div className={`base-node ${selected ? 'selected' : ''}`}>
      {inputs.map((input, index) => (
        <Handle
          key={input.id}
          type="target"
          position={POSITION_MAP[input.position || 'left']}
          id={input.id}
          style={{ top: input.top ?? `${((index + 1) / (inputs.length + 1)) * 100}%` }}
          title={input.label}
        />
      ))}

      <div className="base-node__header">
        <h3 className="base-node__title">{config.title}</h3>
        {config.description && (
          <p className="base-node__description">{config.description}</p>
        )}
      </div>

      <div className="base-node__body">
        {children}
        {fields.map((field) => (
          <div key={field.name} className="base-node__field">
            {field.label && <label>{field.label}</label>}
            {renderField(field, id, data, updateNodeField)}
          </div>
        ))}
      </div>

      {outputs.map((output, index) => (
        <Handle
          key={output.id}
          type="source"
          position={POSITION_MAP[output.position || 'right']}
          id={output.id}
          style={{ top: output.top ?? `${((index + 1) / (outputs.length + 1)) * 100}%` }}
          title={output.label}
        />
      ))}
    </div>
  );
}
