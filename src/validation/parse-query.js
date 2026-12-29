// Parse a query string
// Turn a URL query string into an object.

function parseQuery(query) {
  const params = new URLSearchParams(query.replace(/^\?/, ''));
  return Object.fromEntries(params.entries());
}

module.exports = parseQuery;
