import { InputNode, inputNodeConfig } from './inputNode';
import { OutputNode, outputNodeConfig } from './outputNode';
import { LLMNode, llmNodeConfig } from './llmNode';
import { TextNode } from './textNode';
import { FilterNode, filterNodeConfig } from './filterNode';
import { MergeNode, mergeNodeConfig } from './mergeNode';
import { TransformNode, transformNodeConfig } from './transformNode';
import { HttpNode, httpNodeConfig } from './httpNode';
import { ConditionalNode, conditionalNodeConfig } from './conditionalNode';
import { MathNode, mathNodeConfig } from './mathNode';
import { APIRequestNode, apiRequestNodeConfig } from './apiRequestNode';
import { DelayNode, delayNodeConfig } from './delayNode';
import { DatabaseNode, databaseNodeConfig } from './databaseNode';

const textNodeMeta = {
  type: 'text',
  title: 'Text',
  description: 'Template with variables',
  category: 'core',
  defaultData: { text: '' },
};

export const nodeDefinitions = [
  inputNodeConfig,
  outputNodeConfig,
  llmNodeConfig,
  textNodeMeta,
  filterNodeConfig,
  mergeNodeConfig,
  transformNodeConfig,
  httpNodeConfig,
  conditionalNodeConfig,
  mathNodeConfig,
  apiRequestNodeConfig,
  delayNodeConfig,
  databaseNodeConfig,
];

export const nodeTypes = {
  customInput: InputNode,
  customOutput: OutputNode,
  llm: LLMNode,
  text: TextNode,
  filter: FilterNode,
  merge: MergeNode,
  transform: TransformNode,
  http: HttpNode,
  conditional: ConditionalNode,
  math: MathNode,
  api: APIRequestNode,
  delay: DelayNode,
  database: DatabaseNode,
  'vdr-analysis': FilterNode,
  'ic-memo': MergeNode,
  'portfolio-monitor': TransformNode,
  'deal-scorer': HttpNode,
  'doc-extractor': ConditionalNode,
  'meeting-recorder': MathNode,
  'lp-report': APIRequestNode,
  'model-router': DelayNode,
  'compliance-check': DatabaseNode,
};

export function getDefaultNodeData(type) {
  const definition = nodeDefinitions.find((node) => node.type === type);
  return definition?.defaultData ? { ...definition.defaultData } : {};
}

export function getToolbarSections() {
  const sections = {
    core: { label: 'Core', nodes: [] },
    demo: { label: 'Demo Nodes', nodes: [] },
  };

  nodeDefinitions.forEach((definition) => {
    const category = definition.category || 'core';
    if (!sections[category]) {
      sections[category] = { label: category, nodes: [] };
    }
    sections[category].nodes.push(definition);
  });

  return Object.values(sections);
}
