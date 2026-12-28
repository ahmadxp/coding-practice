// Truncate text
// Shorten text to a maximum length with an ellipsis.

function truncate(text, maxLength) {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength - 1) + '…';
}

module.exports = truncate;
