import test from 'node:test';
import assert from 'node:assert/strict';
import { clock, compareExtraction, features, inspectCall, nextTurnIndex, radio, speedKmh } from '../src/features/lap/signals.ts';

const approach = { speed: 50, throttle: true, brake: false, progress: .05 };
const exit = { speed: 20, throttle: false, brake: true, progress: .07 };
const frames = [...Array(10).fill(approach), exit, { ...exit, progress: 1 }];

test('cross-view clock, corner jumps and units follow the recorded frames', () => {
  assert.equal(clock(104.163), '01:44.1');
  assert.equal(clock(59.999), '00:59.9');
  assert.equal(speedKmh(approach), 180);
  assert.equal(speedKmh({ speed: -10 }), 36);
  assert.equal(nextTurnIndex(frames, 3, 1), 10);
  assert.equal(nextTurnIndex(frames, 11, -1), 10);
  assert.equal(nextTurnIndex(frames, 8, -1), 0);
  assert.equal(nextTurnIndex(frames, 10, 1), 11);
  assert.equal(radio(approach, 'brief'), 'T01. 180 km/h. Throttle.');
  assert.match(radio(frames.at(-1), 'full'), /finish line/);
});

test('radio checks compare output with measured values, including coincidental matches', () => {
  assert.equal(inspectCall(frames, 10, 'Clean').passed, true);
  assert.deepEqual(inspectCall(frames, 10, 'Wrong unit').checks[1], { field: 'Speed', want: '72 km/h', got: '20 km/h' });
  assert.equal(inspectCall(frames, 0, 'Stale call').passed, true);
  assert.equal(inspectCall(frames, 10, 'Stale call').passed, false);
  assert.equal(inspectCall([{ ...exit, speed: 0 }], 0, 'Wrong unit').passed, true);
});

test('a higher score still fails when it loses a correct field', () => {
  const result = compareExtraction(exit, false);
  assert.ok(result.after > result.before);
  assert.equal(result.accepted, false);
  assert.deepEqual(result.rows.filter(row => row.lost).map(row => row.field), ['Pedal']);
  const fixed = compareExtraction(exit, true);
  assert.equal(fixed.accepted, true);
  assert.equal(fixed.rows[2].after, 'Brake');
});

test('local style measures handle blank and edited calls', () => {
  assert.deepEqual(features(''), { words: 0, average: '0.0', punctuation: 0, digits: 0 });
  assert.deepEqual(features('Box, box! 42'), { words: 3, average: '2.7', punctuation: 2, digits: 2 });
  assert.equal(features('You’re on the brakes.').words, 4);
});
