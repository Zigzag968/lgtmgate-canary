'use strict';

/**
 * Return a string with every run of spaces replaced by a single space.
 * Only U+0020 is squeezed: tabs and newlines stay, and nothing is trimmed.
 *
 *   squeezeSpaces("a  b     c") -> "a b c"
 *   squeezeSpaces("   a   ")    -> " a "
 *   squeezeSpaces("")           -> ""
 *
 * @param {string} text
 * @returns {string}
 */
function squeezeSpaces(text) {
  if (typeof text !== 'string') {
    throw new TypeError('squeezeSpaces: text must be a string');
  }
  return text.replace(/ {2,}/g, ' ');
}

module.exports = { squeezeSpaces };
