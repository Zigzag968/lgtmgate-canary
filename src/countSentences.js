'use strict';

/**
 * Count the sentences in a string: the non-empty segments separated by runs
 * of ".", "!" or "?". Whitespace-only segments are not counted.
 * Every "." is a separator, so "3.14" and "e.g." are split too.
 *
 *   countSentences("Hi. Bye!")       -> 2
 *   countSentences("Wait... what?!") -> 2
 *   countSentences("no punctuation") -> 1
 *   countSentences("")               -> 0
 *
 * @param {string} text
 * @returns {number}
 */
function countSentences(text) {
  if (typeof text !== 'string') {
    throw new TypeError('countSentences: text must be a string');
  }
  return text.split(/[.!?]+/).filter((segment) => segment.trim()).length;
}

module.exports = { countSentences };
