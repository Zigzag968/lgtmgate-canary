'use strict';

/**
 * Convert a string to snake_case: lowercase words joined by single underscores.
 * Words are split on whitespace, underscores and hyphens.
 *
 *   snakeCase("Hello World")    -> "hello_world"
 *   snakeCase("foo-bar baz")    -> "foo_bar_baz"
 *   snakeCase("--a__B  c-")     -> "a_b_c"
 *   snakeCase("   ")            -> ""
 *
 * @param {string} text
 * @returns {string}
 */
function snakeCase(text) {
  if (typeof text !== 'string') {
    throw new TypeError('snakeCase: text must be a string');
  }
  return text
    .split(/[\s_-]+/)
    .filter(Boolean)
    .map((w) => w.toLowerCase())
    .join('_');
}

module.exports = { snakeCase };
