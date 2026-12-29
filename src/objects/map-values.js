// Map object values
// Transform every value in an object.

function mapValues(obj, transform) {
  const result = {};
  for (const [key, value] of Object.entries(obj)) {
    result[key] = transform(value, key);
  }
  return result;
}

module.exports = mapValues;
