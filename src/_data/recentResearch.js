const publications = require('./publications.json');

// Sort order for "Recent research" on the home page:
//   1. entries with an explicit `added` ISO date, newest first — the same
//      direction the /research "Recently Added" view uses, so a new entry
//      leads on both pages instead of leading on one and trailing on the other,
//   2. then by year (newer first),
//   3. finally by original JSON array order as a stable tiebreaker.
// Add `"added": "YYYY-MM-DD"` to new publications.json entries to surface them here.
// `"homePreview": false` keeps an entry off the home page; it still appears on /research.
// `"homeFeature": true` puts an entry first as a large card that fills the left
// column (two of the four slots); the next entries fill the right column.
const SLOTS = 4;

const sorted = publications
  .filter((p) => p.homePreview !== false)
  .map((p, idx) => ({ ...p, _idx: idx }))
  .sort((a, b) => {
    if (a.added && b.added) return b.added.localeCompare(a.added);
    if (a.added) return -1;
    if (b.added) return 1;
    if (b.year !== a.year) return (b.year || 0) - (a.year || 0);
    return a._idx - b._idx;
  });

// At most one feature: the newest entry marked homeFeature.
const feature = sorted.find((p) => p.homeFeature);
const rest = sorted.filter((p) => p !== feature);

module.exports = feature
  ? [{ ...feature, _feature: true }, ...rest.slice(0, SLOTS - 2)]
  : rest.slice(0, SLOTS);
