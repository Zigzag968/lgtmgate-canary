'use strict';

/**
 * Count the ASCII capital letters (A-Z) in a string.
 * Non-ASCII capitals are not counted.
 *
 *   countUpperCase("AbC d")       -> 2
 *   countUpperCase("no capitals") -> 0
 *   countUpperCase("")            -> 0
 *
 * @param {string} text
 * @returns {number}
 */
function countUpperCase(text) {
  if (typeof text !== 'string') {
    throw new TypeError('countUpperCase: text must be a string');
  }
  return (text.match(/[A-Z]/g) || []).length;
}

module.exports = { countUpperCase };
