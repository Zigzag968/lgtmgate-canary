'use strict';

/**
 * Convert a string to kebab-case: lowercase words joined by single hyphens.
 * Any run of non-letter, non-digit characters is a separator.
 *
 *   kebabCase("Hello World")      -> "hello-world"
 *   kebabCase("a \t b!!c")        -> "a-b-c"
 *   kebabCase("  --Crème Brûlée") -> "crème-brûlée"
 *
 * @param {string} input
 * @returns {string}
 */
function kebabCase(input) {
  if (typeof input !== 'string') {
    throw new TypeError('kebabCase: input must be a string');
  }
  return input
    .toLowerCase()
    .split(/[^\p{L}\p{N}]+/u)
    .filter(Boolean)
    .join('-');
}

module.exports = { kebabCase };
