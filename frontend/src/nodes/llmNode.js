import { createNode } from './createNode';

export const llmNodeConfig = {
  type: 'llm',
  title: 'LLM',
  description: 'Language model step',
  category: 'core',
  defaultData: { model: 'gpt-4', system: '', prompt: '' },
  inputs: [
    { id: 'system', label: 'System', top: '35%' },
    { id: 'prompt', label: 'Prompt', top: '65%' },
  ],
  outputs: [{ id: 'response', label: 'Response' }],
  fields: [
    {
      name: 'model',
      label: 'Model',
      type: 'select',
      defaultValue: 'gpt-4',
      options: [
        { value: 'gpt-4', label: 'GPT-4' },
        { value: 'gpt-3.5', label: 'GPT-3.5' },
        { value: 'claude', label: 'Claude' },
      ],
    },
  ],
};

export const LLMNode = createNode(llmNodeConfig);
