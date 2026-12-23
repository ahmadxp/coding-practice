// Simple email check
// A small sanity check for email shaped strings.

function isEmail(value) {
  return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(String(value).trim());
}

module.exports = isEmail;
