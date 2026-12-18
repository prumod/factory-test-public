/**
 * Capitalize the first character of a string and leave the rest unchanged.
 * Returns an empty string for empty input.
 *
 * @param {string} s - The input string.
 * @returns {string} The string with its first character upper-cased.
 */
export function capitalize(s) {
  if (s.length === 0) return '';
  return s[0].toUpperCase() + s.slice(1);
}

/**
 * Count the words in a string. Words are separated by any whitespace;
 * empty segments are ignored.
 *
 * @param {string} s - The input string.
 * @returns {number} The number of words.
 */
export function wordCount(s) {
  return s.split(/\s+/).filter(Boolean).length;
}
