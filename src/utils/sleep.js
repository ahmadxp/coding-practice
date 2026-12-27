// Sleep helper
// Wait for a number of milliseconds with a promise.

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

module.exports = sleep;
