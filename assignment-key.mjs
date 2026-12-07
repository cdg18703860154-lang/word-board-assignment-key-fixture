export function assignmentKey(board, { regionIds, wordIds, slotsPerRegion }) {
  if ([...regionIds, ...wordIds].some(id => typeof id !== 'string' || id.length === 0)) {
    throw new TypeError('Region and word IDs must be nonempty strings');
  }

  const bank = new Set(wordIds);
  if (!Number.isInteger(slotsPerRegion) || slotsPerRegion < 1 || regionIds.length === 0
    || new Set(regionIds).size !== regionIds.length || bank.size !== wordIds.length
    || bank.size !== regionIds.length * slotsPerRegion) {
    throw new RangeError('The layout must define unique IDs and a word for each slot');
  }
  if (Object.keys(board).length !== regionIds.length) {
    throw new RangeError('The board must contain exactly the configured regions');
  }

  const used = new Set();
  const regions = [...regionIds].sort().map(region => {
    const words = Object.hasOwn(board, region) ? board[region] : undefined;
    if (!Array.isArray(words) || words.length !== slotsPerRegion) {
      throw new RangeError(`Region ${region} must contain ${slotsPerRegion} words`);
    }
    for (const word of words) {
      if (!bank.has(word)) throw new RangeError(`Unknown word ID: ${word}`);
      if (used.has(word)) throw new RangeError(`Word ID assigned more than once: ${word}`);
      used.add(word);
    }
    return [region, [...words].sort()];
  });

  return JSON.stringify(regions);
}
