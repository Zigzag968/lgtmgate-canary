'use strict';

/**
 * Return the longest whitespace-separated word of a string, its length counted
 * in Unicode code points. The first one wins a tie; no word yields "".
 *
 *   longestWord("a bbb cc") -> "bbb"
 *   longestWord("aa bb")    -> "aa"
 *   longestWord("   ")      -> ""
 *
 * @param {string} text
 * @returns {string}
 */
function longestWord(text) {
  if (typeof text !== 'string') {
    throw new TypeError('longestWord: text must be a string');
  }
  let longest = '';
  let longestLength = 0;
  for (const word of text.split(/\s+/)) {
    const { length } = Array.from(word);
    if (length > longestLength) {
      longest = word;
      longestLength = length;
    }
  }
  return longest;
}

module.exports = { longestWord };
