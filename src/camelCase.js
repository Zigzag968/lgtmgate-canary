'use strict';

/**
 * Convert a string to camelCase. Words are split on spaces, hyphens and
 * underscores only; empty parts are dropped.
 *
 *   camelCase("hello world")  -> "helloWorld"
 *   camelCase("Foo-bar_baz")  -> "fooBarBaz"
 *   camelCase("   ")          -> ""
 *
 * @param {string} text
 * @returns {string}
 */
function camelCase(text) {
  if (typeof text !== 'string') {
    throw new TypeError('camelCase: text must be a string');
  }
  return text
    .split(/[ _-]+/)
    .filter(Boolean)
    .map((word, index) =>
      index === 0
        ? word.toLowerCase()
        : word[0].toUpperCase() + word.slice(1).toLowerCase(),
    )
    .join('');
}

module.exports = { camelCase };
