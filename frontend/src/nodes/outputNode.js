import { createNode } from './createNode';

export const outputNodeConfig = {
  type: 'customOutput',
  title: 'Output',
  description: 'Pipeline result',
  category: 'core',
  defaultData: { outputName: 'output_1', outputType: 'Text' },
  inputs: [{ id: 'value', label: 'Value' }],
  fields: [
    { name: 'outputName', label: 'Name', type: 'text', defaultValue: 'output_1' },
    {
      name: 'outputType',
      label: 'Type',
      type: 'select',
      defaultValue: 'Text',
      options: [
        { value: 'Text', label: 'Text' },
        { value: 'Image', label: 'Image' },
      ],
    },
  ],
};

export const OutputNode = createNode(outputNodeConfig);
