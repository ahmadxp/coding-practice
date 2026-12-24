// Palindrome check
// Check if text reads the same forwards and backwards.

function isPalindrome(text) {
  const cleaned = text.toLowerCase().replace(/[^a-z0-9]/g, '');
  return cleaned === cleaned.split('').reverse().join('');
}

module.exports = isPalindrome;
