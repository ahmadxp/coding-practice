// Name initials
// Get uppercase initials from a full name.

function initials(name) {
  return name
    .trim()
    .split(/\s+/)
    .map((word) => word[0].toUpperCase())
    .join('');
}

module.exports = initials;
