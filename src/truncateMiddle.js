'use strict';

/**
 * Truncate text to at most `max` Unicode code points by cutting out its middle.
 *
 * If the text has `max` code points or fewer it is returned unchanged.
 * Otherwise the result has exactly `max` code points: the start of the text, a
 * single "…" (one code point), then the end of the text. When the `max - 1` kept
 * code points cannot be split evenly, the start keeps the extra one. Whitespace
 * around the cut is preserved:
 *   truncateMiddle("abcdefghij", 5) -> "ab…ij"
 *   truncateMiddle("abcdefghij", 6) -> "abc…ij"
 *   truncateMiddle("Hi", 5) -> "Hi"
 *
 * @param {string} text
 * @param {number} max positive integer
 * @returns {string}
 */
function truncateMiddle(text, max) {
  if (typeof text !== 'string') {
    throw new TypeError('truncateMiddle: text must be a string');
  }
  if (!Number.isInteger(max) || max < 1) {
    throw new RangeError('truncateMiddle: max must be a positive integer');
  }
  const chars = Array.from(text);
  if (chars.length <= max) {
    return text;
  }
  const head = Math.ceil((max - 1) / 2);
  const tail = max - 1 - head;
  // Not slice(-tail): a tail of 0 would return the whole array.
  return chars.slice(0, head).join('') + '…' + chars.slice(chars.length - tail).join('');
}

module.exports = { truncateMiddle };
