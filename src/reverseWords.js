'use strict';

/**
 * Return the words of a string in reverse order, separated by single spaces.
 *
 *   reverseWords("Ada Lovelace")        -> "Lovelace Ada"
 *   reverseWords("  one \t two\nthree") -> "three two one"
 *   reverseWords("   ")                 -> ""
 *
 * @param {string} text
 * @returns {string}
 */
function reverseWords(text) {
  if (typeof text !== 'string') {
    throw new TypeError('reverseWords: text must be a string');
  }
  return text.split(/\s+/).filter(Boolean).reverse().join(' ');
}

module.exports = { reverseWords };
