import { createNode } from './createNode';

export const inputNodeConfig = {
  type: 'customInput',
  title: 'Input',
  description: 'Pipeline entry point',
  category: 'core',
  defaultData: { inputName: 'input_1', inputType: 'Text' },
  outputs: [{ id: 'value', label: 'Value' }],
  fields: [
    { name: 'inputName', label: 'Name', type: 'text', defaultValue: 'input_1' },
    {
      name: 'inputType',
      label: 'Type',
      type: 'select',
      defaultValue: 'Text',
      options: [
        { value: 'Text', label: 'Text' },
        { value: 'File', label: 'File' },
      ],
    },
  ],
};

export const InputNode = createNode(inputNodeConfig);
