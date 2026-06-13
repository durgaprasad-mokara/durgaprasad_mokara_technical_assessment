import { createNode } from './createNode';

export const delayNodeConfig = {
  type: 'model-router',
  title: 'Model Router',
  description: 'Pause pipeline execution',
  category: 'demo',
  defaultData: { duration: '1000' },
  inputs: [{ id: 'trigger', label: 'Trigger' }],
  outputs: [{ id: 'done', label: 'Done' }],
  fields: [
    {
      name: 'duration',
      label: 'Delay (ms)',
      type: 'text',
      defaultValue: '1000',
      placeholder: '1000',
    },
  ],
};

export const DelayNode = createNode(delayNodeConfig);
