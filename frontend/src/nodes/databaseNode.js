import { createNode } from './createNode';

export const databaseNodeConfig = {
  type: 'compliance-check',
  title: 'Compliance Check',
  description: 'Query or store data',
  category: 'demo',
  defaultData: { action: 'query', table: 'items' },
  inputs: [{ id: 'payload', label: 'Payload' }],
  outputs: [{ id: 'result', label: 'Result' }],
  fields: [
    {
      name: 'action',
      label: 'Action',
      type: 'select',
      defaultValue: 'query',
      options: [
        { value: 'query', label: 'Query' },
        { value: 'insert', label: 'Insert' },
        { value: 'update', label: 'Update' },
        { value: 'delete', label: 'Delete' },
      ],
    },
    {
      name: 'table',
      label: 'Table',
      type: 'text',
      defaultValue: 'items',
    },
  ],
};

export const DatabaseNode = createNode(databaseNodeConfig);
