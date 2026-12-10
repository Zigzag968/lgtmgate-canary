'use strict';

/**
 * Return the camelCase form of a text. A word is a run of ASCII letters or
 * digits; any other character separates words. The first word is lowercased,
 * each later word is lowercased with its first character uppercased.
 *
 *   camelCase("Hello world")       -> "helloWorld"
 *   camelCase("  FOO_bar--BAZ!  ") -> "fooBarBaz"
 *   camelCase("")                  -> ""
 *
 * @param {string} text
 * @returns {string}
 */
function camelCase(text) {
  if (typeof text !== 'string') {
    throw new TypeError('camelCase: text must be a string');
  }
  // Match before changing case: lowercasing first would turn some non-ASCII
  // characters (U+212A, the Kelvin sign) into ASCII letters.
  const words = text.match(/[A-Za-z0-9]+/g) || [];
  return words
    .map((word, i) => {
      const lower = word.toLowerCase();
      return i === 0 ? lower : lower[0].toUpperCase() + lower.slice(1);
    })
    .join('');
}

module.exports = { camelCase };
