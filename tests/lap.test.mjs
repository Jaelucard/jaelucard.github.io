import assert from 'node:assert/strict';
import test from 'node:test';
import { GET } from '../src/app/reference-lap.json/route.ts';
import { referenceLap } from '../src/features/lap/reference.ts';
import { createRecorder, encodeLap, parseLap } from '../src/features/lap/telemetry.ts';
import { CHECKPOINT_COUNT, createGame, INPUT_IDLE, resetGame, SIMULATION_STEP, updateGame } from '../src/features/marina-bay/simulation.ts';
import { projectToTrack, ROAD_HALF_WIDTH, TRACK } from '../src/features/marina-bay/track.ts';

const reference = referenceLap();

test('the static replay repeats a valid simulator drive through every checkpoint region', async () => {
  const response = GET();
  assert.equal(response.status, 200);
  assert.match(response.headers.get('content-type'), /application\/json/);
  const wire = await response.text();
  assert.equal(wire, JSON.stringify(encodeLap(reference)));
  const frames = parseLap(JSON.parse(wire));
  assert.equal(frames[0].t, 0);
  assert.equal(frames[0].speed, 0);
  const finish = frames.at(-1);
  assert.ok(finish.t > 90 && finish.t < 150);
  assert.ok(Math.abs(finish.t - reference.at(-1).t) < 0.001);
  assert.equal(finish.progress, 1);
  const regions = new Set();
  for (const [i, frame] of frames.entries()) {
    const road = projectToTrack(frame.x, frame.y);
    assert.ok(road.distance <= ROAD_HALF_WIDTH);
    assert.equal(frame.offTrack, false);
    regions.add(Math.floor(road.s / TRACK.length * CHECKPOINT_COUNT));
    if (frame !== finish) assert.equal(frame.t, i / 10);
    assert.equal(frame.throttle, reference[i].throttle);
    assert.equal(frame.brake, reference[i].brake);
    assert.ok(Math.abs(frame.steering - reference[i].steering) < 0.001);
    assert.ok(Math.abs(frame.speed - reference[i].speed) < 0.01);
  }
  assert.equal(regions.size, CHECKPOINT_COUNT);
  assert.ok(frames.some((frame) => frame.brake));
});

test('the decoder rejects truncated, corrupt and oversized replay payloads', () => {
  const wire = encodeLap(reference);
  for (const data of [null, [], wire.slice(1), wire.slice(0, -1), [...wire, ...wire]]) {
    assert.throws(() => parseLap(data));
  }
  for (const row of [null, [0], [0, 0, 0, 0, 0, 0, 8], [0, 0, NaN, 0, 0, 0, 0], [0, 0, 0, 0, 0, -1001, 0]]) {
    assert.throws(() => parseLap([row, ...wire.slice(1)]));
  }
});

function session() {
  const game = createGame();
  const recordings = [];
  const recorder = createRecorder(game, (frames) => recordings.push(frames));
  function drive(seconds, controls) {
    const input = { ...INPUT_IDLE, ...controls };
    for (let tick = 0; tick < Math.round(seconds / SIMULATION_STEP); tick++) {
      updateGame(game, input, SIMULATION_STEP);
      recorder.observe(input);
    }
  }
  return { game, recordings, recorder, drive };
}

test('pausing and restarting preserve the last usable partial drive without streaming updates', () => {
  const { game, recorder, recordings, drive } = session();
  drive(1, {});
  recorder.publish();
  drive(0.5, { throttle: true, left: true });
  assert.equal(recordings.length, 0);
  recorder.publish();
  assert.equal(recordings[0].length, 6);
  assert.ok(recordings[0].at(-1).steering < 0);
  drive(0.5, { throttle: true });
  recorder.publish();
  assert.equal(recordings[1].at(-1).t, 1);
  assert.equal(recordings[0].at(-1).t, 0.5);
  recorder.publish();
  resetGame(game);
  recorder.reset();
  recorder.publish();
  assert.equal(recordings.length, 2);
  // Reverse takes an extra tick to exceed the engine's timer start threshold.
  drive(0.1 + SIMULATION_STEP, { brake: true });
  recorder.publish();
  assert.equal(recordings[2].length, 2);
  assert.equal(recordings[2][0].t, 0);
  assert.ok(recordings[2][1].speed < 0);
});

test('a long attempt retains only the latest 180 seconds and rebases the clock', () => {
  const { recorder, recordings, drive } = session();
  drive(182, { throttle: true });
  recorder.publish();
  assert.equal(recordings.length, 1);
  assert.equal(recordings[0].length, 1801);
  assert.equal(recordings[0][0].t, 0);
  assert.ok(recordings[0][0].speed > 0);
  assert.equal(recordings[0].at(-1).t, 180);
  assert.ok(recordings[0].some((frame) => frame.offTrack));
});
