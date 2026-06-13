import { createNode } from './createNode';

export const conditionalNodeConfig = {
  type: 'doc-extractor',
  title: 'Doc Extractor',
  description: 'Branch on a boolean rule',
  category: 'demo',
  defaultData: { rule: 'value === true' },
  inputs: [{ id: 'value', label: 'Value' }],
  outputs: [
    { id: 'true', label: 'True', top: '35%' },
    { id: 'false', label: 'False', top: '65%' },
  ],
  fields: [
    {
      name: 'rule',
      label: 'Rule',
      type: 'text',
      defaultValue: 'value === true',
    },
  ],
};

export const ConditionalNode = createNode(conditionalNodeConfig);
