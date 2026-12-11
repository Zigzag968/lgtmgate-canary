'use strict';

/**
 * Keep the first `n` words of a string, appending "…" when something was cut.
 *
 * A word is a maximal run of non-whitespace characters (separator `\s+`, the
 * same definition as `wordCount`). If the string has `n` words or fewer it is
 * returned unchanged, original whitespace included. Otherwise the first `n`
 * words are joined by a single space (inner whitespace is normalised) and a
 * single "…" is appended with no space before it:
 *   truncateWords("one two three four", 2) -> "one two…"
 *   truncateWords("one two", 2) -> "one two"
 *   truncateWords("  a   b\tc\nd ", 3) -> "a b c…"
 *
 * @param {string} str
 * @param {number} n positive integer
 * @returns {string}
 */
function truncateWords(str, n) {
  if (typeof str !== 'string') {
    throw new TypeError('truncateWords: str must be a string');
  }
  if (!Number.isInteger(n) || n < 1) {
    throw new RangeError('truncateWords: n must be a positive integer');
  }
  const words = str.split(/\s+/).filter(Boolean);
  if (words.length <= n) {
    return str;
  }
  return words.slice(0, n).join(' ') + '…';
}

module.exports = { truncateWords };
