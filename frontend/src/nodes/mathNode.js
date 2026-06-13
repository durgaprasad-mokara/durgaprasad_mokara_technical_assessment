import { createNode } from './createNode';

export const mathNodeConfig = {
  type: 'meeting-recorder',
  title: 'Meeting Recorder',
  description: 'Compute numeric expressions',
  category: 'demo',
  defaultData: { operation: 'add', valueA: '0', valueB: '0' },
  inputs: [
    { id: 'a', label: 'A', top: '30%' },
    { id: 'b', label: 'B', top: '70%' },
  ],
  outputs: [{ id: 'result', label: 'Result' }],
  fields: [
    {
      name: 'operation',
      label: 'Operation',
      type: 'select',
      defaultValue: 'add',
      options: [
        { value: 'add', label: 'Add' },
        { value: 'subtract', label: 'Subtract' },
        { value: 'multiply', label: 'Multiply' },
        { value: 'divide', label: 'Divide' },
      ],
    },
  ],
};

export const MathNode = createNode(mathNodeConfig);
