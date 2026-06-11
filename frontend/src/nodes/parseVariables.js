const VARIABLE_REGEX = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;

export function parseVariables(text) {
  if (!text) return [];

  const seen = new Set();
  const variables = [];
  let match = VARIABLE_REGEX.exec(text);

  while (match) {
    const name = match[1];
    if (!seen.has(name)) {
      seen.add(name);
      variables.push(name);
    }
    match = VARIABLE_REGEX.exec(text);
  }

  return variables;
}
