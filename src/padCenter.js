'use strict';

/**
 * Center text in a field of `width` Unicode code points, padding with `fill`.
 *
 * If the text already has `width` code points or more it is returned unchanged.
 * When the padding cannot be split evenly, the right side gets the extra one:
 *   padCenter("ab", 5) -> " ab  "
 *   padCenter("ab", 7, "*") -> "**ab***"
 *   padCenter("abcd", 2) -> "abcd"
 *
 * @param {string} text
 * @param {number} width integer >= 0
 * @param {string} [fill] exactly one code point
 * @returns {string}
 */
function padCenter(text, width, fill = ' ') {
  if (typeof text !== 'string') {
    throw new TypeError('padCenter: text must be a string');
  }
  if (typeof fill !== 'string') {
    throw new TypeError('padCenter: fill must be a string');
  }
  if (!Number.isInteger(width) || width < 0) {
    throw new RangeError('padCenter: width must be a non-negative integer');
  }
  if (Array.from(fill).length !== 1) {
    throw new RangeError('padCenter: fill must be exactly one code point');
  }
  const gap = width - Array.from(text).length;
  if (gap <= 0) {
    return text;
  }
  const left = Math.floor(gap / 2);
  return fill.repeat(left) + text + fill.repeat(gap - left);
}

module.exports = { padCenter };
