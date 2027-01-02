'use strict';

const UNITS = [
  ['d', 86400],
  ['h', 3600],
  ['m', 60],
  ['s', 1],
];

/**
 * Format a whole number of seconds as d/h/m/s, largest first, omitting zero units.
 *
 *   formatDuration(3661)  -> "1h 1m 1s"
 *   formatDuration(3600)  -> "1h"
 *   formatDuration(90000) -> "1d 1h"
 *   formatDuration(0)     -> "0s"
 *
 * @param {number} seconds
 * @returns {string}
 */
function formatDuration(seconds) {
  if (typeof seconds !== 'number') {
    throw new TypeError('formatDuration: seconds must be a number');
  }
  if (!Number.isInteger(seconds) || seconds < 0) {
    throw new RangeError('formatDuration: seconds must be a non-negative integer');
  }
  const parts = [];
  let rest = seconds;
  for (const [unit, size] of UNITS) {
    const count = Math.floor(rest / size);
    if (count > 0) {
      parts.push(`${count}${unit}`);
    }
    rest %= size;
  }
  return parts.join(' ') || '0s';
}

module.exports = { formatDuration };
