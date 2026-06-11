import { parseVariables } from './parseVariables';

describe('parseVariables', () => {
  it('returns unique variable names from template text', () => {
    const result = parseVariables('Hello {{name}}, your id is {{userId}}.');

    expect(result).toEqual(['name', 'userId']);
  });

  it('normalizes repeated variables to a single handle', () => {
    const result = parseVariables('Repeat {{value}} and {{value}}');

    expect(result).toEqual(['value']);
  });

  it('ignores invalid or malformed placeholders', () => {
    const result = parseVariables('Invalid {{123}} and {{not valid}} and {{valid_name}}');

    expect(result).toEqual(['valid_name']);
  });

  it('returns an empty array for empty or missing text', () => {
    expect(parseVariables('')).toEqual([]);
    expect(parseVariables(null)).toEqual([]);
    expect(parseVariables(undefined)).toEqual([]);
  });
});
