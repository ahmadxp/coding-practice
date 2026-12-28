// Clamp a number
// Keep a number inside a min/max range.

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

module.exports = clamp;
