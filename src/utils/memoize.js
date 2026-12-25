// Memoize a function
// Cache results so repeated calls are cheap.

function memoize(fnToCache) {
  const cache = new Map();
  return function memoized(...args) {
    const key = JSON.stringify(args);
    if (!cache.has(key)) cache.set(key, fnToCache(...args));
    return cache.get(key);
  };
}

module.exports = memoize;
