'use strict';

/**
 * Return the string with the first letter of each word upper-cased and the
 * rest of each word lower-cased. Whitespace is preserved as is.
 *
 *   titleCase("hello world")  -> "Hello World"
 *   titleCase("hELLO  wORLD") -> "Hello  World"
 *   titleCase("")             -> ""
 *
 * @param {string} text
 * @returns {string}
 */
function titleCase(text) {
  if (typeof text !== 'string') {
    throw new TypeError('titleCase: text must be a string');
  }
  return text.replace(/\S+/g, (word) => {
    const [first] = word;
    return first.toUpperCase() + word.slice(first.length).toLowerCase();
  });
}

module.exports = { titleCase };
