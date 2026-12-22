// Unique values
// Remove duplicate values, keeping the first occurrence.

function unique(items) {
  return [...new Set(items)];
}

module.exports = unique;
