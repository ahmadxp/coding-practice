// Invert an object
// Swap keys and values of a simple object.

function invertObject(obj) {
  const result = {};
  for (const [key, value] of Object.entries(obj)) {
    result[value] = key;
  }
  return result;
}

module.exports = invertObject;
