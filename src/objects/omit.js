// Omit object keys
// Return a copy of an object without the given keys.

function omit(obj, keys) {
  const blocked = new Set(keys);
  const result = {};
  for (const [key, value] of Object.entries(obj)) {
    if (!blocked.has(key)) result[key] = value;
  }
  return result;
}

module.exports = omit;
