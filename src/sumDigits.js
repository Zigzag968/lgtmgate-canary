'use strict';

/**
 * Sum the ASCII digits (0-9) in a string, each digit counted separately.
 * Non-ASCII digits are ignored.
 *
 *   sumDigits("a1b2c3")    -> 6
 *   sumDigits("a12")       -> 3
 *   sumDigits("no digits") -> 0
 *   sumDigits("")          -> 0
 *
 * @param {string} text
 * @returns {number}
 */
function sumDigits(text) {
  if (typeof text !== 'string') {
    throw new TypeError('sumDigits: text must be a string');
  }
  return (text.match(/[0-9]/g) || []).reduce((sum, digit) => sum + Number(digit), 0);
}

module.exports = { sumDigits };
