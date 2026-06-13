import { createNode } from './createNode';

export const filterNodeConfig = {
  type: 'vdr-analysis',
  title: 'VDR Analysis',
  description: 'Keep rows matching a condition',
  category: 'demo',
  defaultData: { condition: 'value > 0' },
  inputs: [{ id: 'data', label: 'Data' }],
  outputs: [{ id: 'filtered', label: 'Filtered' }],
  fields: [
    {
      name: 'condition',
      label: 'Condition',
      type: 'text',
      defaultValue: 'value > 0',
      placeholder: 'e.g. status == "active"',
    },
  ],
};

export const FilterNode = createNode(filterNodeConfig);
