// Days between dates
// Count whole days between two ISO dates.

function daysBetween(startIso, endIso) {
  const start = new Date(startIso + 'T00:00:00Z');
  const end = new Date(endIso + 'T00:00:00Z');
  return Math.abs(Math.round((end - start) / 86400000));
}

module.exports = daysBetween;
