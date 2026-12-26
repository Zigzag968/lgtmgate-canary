'use strict';

/**
 * Swap the case of every letter: upper-case becomes lower-case and the reverse.
 * Every other character is left unchanged.
 *
 *   swapCase("Hello, World! 42") -> "hELLO, wORLD! 42"
 *   swapCase("Éà")               -> "éÀ"
 *   swapCase("ß")                -> "SS"
 *
 * Mappings are the Unicode defaults, so the result can be longer than the input
 * ("ß" becomes "SS") and swapping twice does not always restore it.
 *
 * @param {string} text
 * @returns {string}
 */
function swapCase(text) {
  if (typeof text !== 'string') {
    throw new TypeError('swapCase: text must be a string');
  }
  return text.replace(/(\p{Lu})|\p{Ll}/gu, (letter, upper) =>
    upper ? letter.toLowerCase() : letter.toUpperCase());
}

module.exports = { swapCase };
