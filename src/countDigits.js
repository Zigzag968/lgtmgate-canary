'use strict';

/**
 * Count the ASCII digits (0-9) in a string.
 * Non-ASCII digits are not counted.
 *
 *   countDigits("a1b22")     -> 3
 *   countDigits("no digits") -> 0
 *   countDigits("")          -> 0
 *
 * @param {string} text
 * @returns {number}
 */
function countDigits(text) {
  if (typeof text !== 'string') {
    throw new TypeError('countDigits: text must be a string');
  }
  return (text.match(/[0-9]/g) || []).length;
}

module.exports = { countDigits };
