import { createNode } from './createNode';

export const mergeNodeConfig = {
  type: 'ic-memo',
  title: 'IC Memo',
  description: 'Combine multiple inputs',
  category: 'demo',
  defaultData: { strategy: 'concat' },
  inputs: [
    { id: 'inputA', label: 'Input A', top: '35%' },
    { id: 'inputB', label: 'Input B', top: '65%' },
  ],
  outputs: [{ id: 'merged', label: 'Merged' }],
  fields: [
    {
      name: 'strategy',
      label: 'Strategy',
      type: 'select',
      defaultValue: 'concat',
      options: [
        { value: 'concat', label: 'Concatenate' },
        { value: 'zip', label: 'Zip' },
        { value: 'union', label: 'Union' },
      ],
    },
  ],
};

export const MergeNode = createNode(mergeNodeConfig);
