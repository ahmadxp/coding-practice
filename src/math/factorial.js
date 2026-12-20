// Factorial
// Compute n! iteratively.

function factorial(n) {
  if (!Number.isInteger(n) || n < 0) {
    throw new Error('n must be a non-negative integer');
  }
  let result = 1;
  for (let i = 2; i <= n; i++) result *= i;
  return result;
}

module.exports = factorial;
