import assert from 'node:assert/strict';
import test from 'node:test';

import { assignmentKey } from './assignment-key.mjs';

const layout = {
  regionIds: ['bay', 'pier', 'dock'],
  wordIds: ['Nim', 'Vek', 'Tol', 'Wex', 'Cas', 'Pog'],
  slotsPerRegion: 2,
};
const board = { bay: ['Vek', 'Nim'], pier: ['Tol', 'Wex'], dock: ['Pog', 'Cas'] };

test('reordering regions or words preserves the key and leaves the board intact', () => {
  const reordered = { dock: ['Cas', 'Pog'], bay: ['Nim', 'Vek'], pier: ['Wex', 'Tol'] };
  const key = assignmentKey(board, layout);

  assert.equal(assignmentKey(reordered, layout), key);
  assert.deepEqual(JSON.parse(key), [
    ['bay', ['Nim', 'Vek']],
    ['dock', ['Cas', 'Pog']],
    ['pier', ['Tol', 'Wex']],
  ]);
  assert.deepEqual(board.bay, ['Vek', 'Nim']);
  assert.deepEqual(layout.regionIds, ['bay', 'pier', 'dock']);
});

test('exchanging two words between regions creates a new key', () => {
  const changed = { ...board, bay: ['Wex', 'Nim'], pier: ['Tol', 'Vek'] };
  assert.notEqual(assignmentKey(changed, layout), assignmentKey(board, layout));
});

test('a partial board and a board with the wrong region are rejected', () => {
  assert.throws(() => assignmentKey({ ...board, bay: ['Nim'] }, layout), /bay must contain 2 words/);
  const { bay, ...otherRegions } = board;
  assert.throws(() => assignmentKey({ ...otherRegions, hill: bay }, layout), /bay must contain 2 words/);
});

test('unknown and repeated words are rejected even when all regions are full', () => {
  assert.throws(() => assignmentKey({ ...board, bay: ['Vek', 'Gim'] }, layout), /Unknown word ID: Gim/);
  assert.throws(() => assignmentKey({ ...board, bay: ['Vek', 'Tol'] }, layout), /assigned more than once: Tol/);
});

test('a layout cannot declare repeated IDs or more words than slots', () => {
  assert.throws(() => assignmentKey(board, { ...layout, regionIds: ['bay', 'bay', 'dock'] }), /unique IDs/);
  assert.throws(() => assignmentKey(board, { ...layout, wordIds: [...layout.wordIds, 'Zek'] }), /word for each slot/);
});
