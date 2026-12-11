'use strict';

/**
 * Convert a string to snake_case: lowercase words joined by single underscores.
 * Any run of non-letter, non-digit characters is a word separator.
 *
 *   snakeCase("Hello World foo-bar") -> "hello_world_foo_bar"
 *   snakeCase("Version 2 beta")      -> "version_2_beta"
 *   snakeCase("  --  ")              -> ""
 *
 * @param {string} str
 * @returns {string}
 */
function snakeCase(str) {
  if (typeof str !== 'string') {
    throw new TypeError('snakeCase: str must be a string');
  }
  return str
    .toLowerCase()
    .split(/[^\p{L}\p{N}]+/u)
    .filter(Boolean)
    .join('_');
}

module.exports = { snakeCase };
