// Rotate an array
// Rotate array elements by a number of steps.

function rotate(items, steps) {
  if (items.length === 0) return [];
  const shift = ((steps % items.length) + items.length) % items.length;
  if (shift === 0) return [...items];
  return [...items.slice(-shift), ...items.slice(0, -shift)];
}

module.exports = rotate;
