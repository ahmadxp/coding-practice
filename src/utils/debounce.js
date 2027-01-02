// Debounce a function
// Only run a function after calls stop for a while.

function debounce(fnToDelay, waitMs) {
  let timer = null;
  return function debounced(...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fnToDelay(...args), waitMs);
  };
}

module.exports = debounce;
