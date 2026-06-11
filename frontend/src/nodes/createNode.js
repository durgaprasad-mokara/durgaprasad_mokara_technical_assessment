import { BaseNode } from './BaseNode';

export function createNode(config) {
  function ConfigNode({ id, data, selected }) {
    return (
      <BaseNode id={id} data={data} config={config} selected={selected}>
        {config.renderBody?.({ id, data })}
      </BaseNode>
    );
  }

  ConfigNode.displayName = config.displayName || config.title;
  return ConfigNode;
}
