// Number range
// Build an array of numbers from start to end (exclusive).

function range(start, end, step = 1) {
  if (step === 0) throw new Error('step cannot be 0');
  const numbers = [];
  if (step > 0) {
    for (let n = start; n < end; n += step) numbers.push(n);
  } else {
    for (let n = start; n > end; n += step) numbers.push(n);
  }
  return numbers;
}

module.exports = range;
