'use strict';

/**
 * Partly hide an e-mail address: keep the first Unicode code point of the local
 * part, then exactly three asterisks whatever its length, then "@" and the full
 * domain. A valid address has exactly one "@" with text on both sides; any other
 * string yields "***". Characters are kept as received (no trim, no case change).
 *
 *   maskEmail("alice@example.com")  -> "a***@example.com"
 *   maskEmail("b@sub.example.org")  -> "b***@sub.example.org"
 *   maskEmail("alice")              -> "***"
 *
 * @param {string} address
 * @returns {string}
 */
function maskEmail(address) {
  if (typeof address !== 'string') {
    throw new TypeError('maskEmail: address must be a string');
  }
  const parts = address.split('@');
  if (parts.length !== 2 || !parts[0] || !parts[1]) {
    return '***';
  }
  return `${Array.from(parts[0])[0]}***@${parts[1]}`;
}

module.exports = { maskEmail };
