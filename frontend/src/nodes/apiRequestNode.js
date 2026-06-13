import { createNode } from './createNode';

export const apiRequestNodeConfig = {
  type: 'lp-report',
  title: 'LP Report',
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
        { value: 'DELETE', label: 'DELETE' },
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

export const APIRequestNode = createNode(apiRequestNodeConfig);
