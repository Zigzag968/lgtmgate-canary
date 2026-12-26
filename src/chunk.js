'use strict';

/**
 * Split an array into consecutive sub-arrays of at most `size` elements.
 *
 * The last sub-array holds the remainder. The input array is not mutated.
 *   chunk([1, 2, 3, 4, 5], 2) -> [[1, 2], [3, 4], [5]]
 *   chunk([], 3) -> []
 *
 * @param {Array} items
 * @param {number} size positive integer
 * @returns {Array<Array>}
 */
function chunk(items, size) {
  if (!Array.isArray(items)) {
    throw new TypeError('chunk: items must be an array');
  }
  if (!Number.isInteger(size) || size < 1) {
    throw new RangeError('chunk: size must be a positive integer');
  }
  const chunks = [];
  for (let i = 0; i < items.length; i += size) {
    chunks.push(items.slice(i, i + size));
  }
  return chunks;
}

module.exports = { chunk };
