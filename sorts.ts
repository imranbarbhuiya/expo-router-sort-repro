export const sorts = { times: [] as number[] };

/** Times every sort of route nodes, so the cost shows without a change to Expo Router. */
const sort = Array.prototype.sort;
Array.prototype.sort = function (this: any[], compare) {
  if (this.length < 100 || !this[0]?.contextKey) return sort.call(this, compare);
  const startedAt = performance.now();
  const sorted = sort.call(this, compare);
  sorts.times.push(performance.now() - startedAt);
  return sorted;
};
