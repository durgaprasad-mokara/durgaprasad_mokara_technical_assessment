import { createNode } from './createNode';

export const httpNodeConfig = {
  type: 'deal-scorer',
  title: 'Deal Scorer',
  description: 'Call an external API',
  category: 'demo',
  defaultData: { method: 'GET', url: 'https://api.example.com' },
  inputs: [{ id: 'body', label: 'Body' }],
  outputs: [{ id: 'response', label: 'Response' }],
  fields: [
    {
      name: 'method',
      label: 'Method',
      type: 'select',
      defaultValue: 'GET',
      options: [
        { value: 'GET', label: 'GET' },
        { value: 'POST', label: 'POST' },
        { value: 'PUT', label: 'PUT' },
      ],
    },
    {
      name: 'url',
      label: 'URL',
      type: 'text',
      defaultValue: 'https://api.example.com',
    },
  ],
};

export const HttpNode = createNode(httpNodeConfig);
