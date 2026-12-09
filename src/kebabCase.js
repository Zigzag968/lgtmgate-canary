'use strict';

/**
 * Turn a string into kebab case.
 *
 * Words are split on whitespace, "_", "-" and a lower-to-upper case change; the
 * result is lower case, joined with "-". Every other character is kept.
 *
 *   kebabCase("helloWorld")    -> "hello-world"
 *   kebabCase(" Foo__bar - ")  -> "foo-bar"
 *   kebabCase("XMLParser")     -> "xmlparser"
 *
 * @param {string} text
 * @returns {string}
 */
function kebabCase(text) {
  if (typeof text !== 'string') {
    throw new TypeError('kebabCase: text must be a string');
  }
  return text
    .replace(/(?<=\p{Ll})(?=\p{Lu})/gu, ' ')
    .split(/[\s_-]+/)
    .filter(Boolean)
    .join('-')
    .toLowerCase();
}

module.exports = { kebabCase };
