import { createNode } from './createNode';

export const transformNodeConfig = {
  type: 'portfolio-monitor',
  title: 'Portfolio Monitor',
  description: 'Map or reshape data',
  category: 'demo',
  defaultData: { expression: 'item => item' },
  inputs: [{ id: 'input', label: 'Input' }],
  outputs: [{ id: 'output', label: 'Output' }],
  fields: [
    {
      name: 'expression',
      label: 'Expression',
      type: 'text',
      defaultValue: 'item => item',
    },
  ],
};

export const TransformNode = createNode(transformNodeConfig);
