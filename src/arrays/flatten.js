// Flatten nested arrays
// Flatten nested arrays into a single level.

function flatten(items) {
  const result = [];
  for (const item of items) {
    if (Array.isArray(item)) result.push(...flatten(item));
    else result.push(item);
  }
  return result;
}

module.exports = flatten;
