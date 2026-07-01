/**
 * @file Convert strings to URL-friendly slugs
 *
 * Handles Unicode, diacritics, and special characters.
 */

const CHAR_MAP = {
  'à': 'a', 'á': 'a', 'â': 'a', 'ã': 'a', 'ä': 'a', 'å': 'a',
  'è': 'e', 'é': 'e', 'ê': 'e', 'ë': 'e',
  'ì': 'i', 'í': 'i', 'î': 'i', 'ï': 'i',
  'ò': 'o', 'ó': 'o', 'ô': 'o', 'õ': 'o', 'ö': 'o',
  'ù': 'u', 'ú': 'u', 'û': 'u', 'ü': 'u',
  'ñ': 'n', 'ç': 'c', 'ß': 'ss',
  'ø': 'o', 'æ': 'ae', 'œ': 'oe',
  'đ': 'd', 'ð': 'd', 'þ': 'th',
  '&': 'and', '@': 'at', '#': 'hash',
};

/**
 * Convert a string to a URL-friendly slug
 *
 * @param {string} input - Raw string
 * @param {Object} [options] - Configuration
 * @param {string} [options.separator='-'] - Word separator
 * @param {boolean} [options.lowercase=true] - Convert to lowercase
 * @param {number} [options.maxLength=0] - Max slug length (0 = no limit)
 * @returns {string} URL-safe slug
 */
function slugify(input, options = {}) {
  const separator = options.separator || '-';
  const lowercase = options.lowercase !== false;
  const maxLength = options.maxLength || 0;

  let slug = String(input);

  // Replace known characters
  slug = slug.split('').map((ch) => CHAR_MAP[ch] || CHAR_MAP[ch.toLowerCase()] || ch).join('');

  // Normalize Unicode and strip combining marks
  slug = slug.normalize('NFD').replace(/[̀-ͯ]/g, '');

  if (lowercase) {
    slug = slug.toLowerCase();
  }

  // Replace non-alphanumeric characters with separator
  slug = slug
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_]+/g, separator)
    .replace(new RegExp(`[${separator}]+`, 'g'), separator)
    .replace(new RegExp(`^${separator}|${separator}$`, 'g'), '');

  if (maxLength > 0) {
    slug = slug.substring(0, maxLength).replace(new RegExp(`${separator}$`), '');
  }

  return slug;
}

module.exports = slugify;
