// Count vowels
// Count vowel letters in a string.

function countVowels(text) {
  const matches = text.toLowerCase().match(/[aiueo]/g);
  return matches ? matches.length : 0;
}

module.exports = countVowels;
