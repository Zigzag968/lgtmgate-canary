'use strict';

/**
 * Remove accents from a text: a letter with diacritics becomes its base letter.
 * Characters without a base letter (ø, ß, œ, æ) are kept unchanged.
 *
 *   stripAccents("Crème brûlée à Noël") -> "Creme brulee a Noel"
 *
 * @param {string} text
 * @returns {string}
 */
function stripAccents(text) {
  if (typeof text !== 'string') {
    throw new TypeError('stripAccents: text must be a string');
  }
  // One code point at a time, so a character that carries no accent is
  // returned as written instead of being rewritten by normalization.
  return text.replace(/./gsu, (char) => {
    const decomposed = char.normalize('NFD');
    const base = decomposed.replace(/[̀-ͯ]/g, '');
    return base === decomposed ? char : base.normalize('NFC');
  });
}

module.exports = { stripAccents };
