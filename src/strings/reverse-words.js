// Reverse word order
// Reverse the order of words in a sentence.

function reverseWords(sentence) {
  return sentence.trim().split(/\s+/).reverse().join(' ');
}

module.exports = reverseWords;
