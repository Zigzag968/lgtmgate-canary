'use strict';

/**
 * Count the ASCII consonants (a-z except a, e, i, o, u) in a string, ignoring
 * case. "y" is counted; accented letters are not.
 *
 *   countConsonants("Hello")  -> 3
 *   countConsonants("RHYTHM") -> 6
 *   countConsonants("")       -> 0
 *
 * @param {string} text
 * @returns {number}
 */
function countConsonants(text) {
  if (typeof text !== 'string') {
    throw new TypeError('countConsonants: text must be a string');
  }
  return (text.match(/[b-df-hj-np-tv-z]/gi) || []).length;
}

module.exports = { countConsonants };
