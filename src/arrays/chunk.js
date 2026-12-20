// Chunk an array
// Split an array into groups of a given size.

function chunk(items, size) {
  if (!Number.isInteger(size) || size < 1) {
    throw new Error('size must be a positive integer');
  }
  const groups = [];
  for (let i = 0; i < items.length; i += size) {
    groups.push(items.slice(i, i + size));
  }
  return groups;
}

module.exports = chunk;
