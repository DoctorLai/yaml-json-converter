import { load, dump, CORE_SCHEMA, mergeTag } from 'js-yaml';

// js-yaml 5 does not merge `<<` keys unless the schema includes mergeTag.
const schema = CORE_SCHEMA.withTags(mergeTag);

// Aliases let a few lines of YAML expand into gigabytes of JSON, which would
// freeze the page. GitHub's 11 MB OpenAPI file makes 15 million characters.
const MAX_JSON_LENGTH = 50_000_000;

// Throws if `data` would be too long as indented JSON. It measures one value at
// a time, counting every copy of an alias, so even a circular one is quick.
function checkJsonLength(data) {
  let length = 0;
  const pending = [[[data], 0]];
  while (pending.length) {
    const [node, depth] = pending.pop();
    for (const key in node) {
      const value = node[key];
      const isContainer = value !== null && typeof value === 'object';
      // Indentation, the key, and a colon, space, comma, and line break.
      length += 2 * depth + JSON.stringify(key).length + 4;
      if (isContainer) pending.push([value, depth + 1]);
      else length += JSON.stringify(value).length;
      if (length > MAX_JSON_LENGTH) {
        throw new Error('the JSON would be too long to show');
      }
    }
  }
}

/**
 * Convert a YAML string to a pretty-printed JSON string.
 * @param {string} yamlStr - The YAML source text.
 * @returns {string} The equivalent JSON, indented with two spaces.
 * @throws {Error} If the input is not valid YAML, or if its aliases expand into
 *   too much JSON. The original `js-yaml` error is allowed to propagate so its
 *   type and stack trace are preserved.
 */
export function convertYamlToJson(yamlStr) {
  const data = load(yamlStr, { schema });
  checkJsonLength(data);
  return JSON.stringify(data, null, 2);
}

/**
 * Convert a JSON string to a YAML string.
 * @param {string} jsonStr - The JSON source text.
 * @returns {string} The equivalent YAML document.
 * @throws {Error} If the input is not valid JSON. The original `JSON.parse`
 *   error is allowed to propagate so its type and stack trace are preserved.
 */
export function convertJsonToYaml(jsonStr) {
  return dump(JSON.parse(jsonStr));
}
