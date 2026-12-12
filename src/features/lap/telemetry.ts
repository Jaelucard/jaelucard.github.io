import { INPUT_IDLE, MAX_REVERSE_SPEED, MAX_SPEED, MIN_LAP_TIME } from '../marina-bay/simulation.ts';
import type { GameState, InputState } from '../marina-bay/simulation.ts';
import { TRACK_VIEW } from '../marina-bay/track.ts';

/** Seconds of simulation time, metres, signed m/s and normalized steering and progress. */
export type Frame = {
  t: number;
  x: number;
  y: number;
  speed: number;
  progress: number;
  steering: number;
  throttle: boolean;
  brake: boolean;
  offTrack: boolean;
};

export type Recordings = { lap?: Frame[]; partial?: Frame[] };
export type SaveRecording = (frames: Frame[], complete: boolean) => void;

const HZ = 10;
export const MAX_SECONDS = 180;
const MAX_FRAMES = MAX_SECONDS * HZ + 1;

function capture(game: GameState, input: Readonly<InputState>, t: number): Frame {
  const { x, y, speed, progress, steering, offTrack } = game;
  return { t, x, y, speed, progress, steering, throttle: input.throttle, brake: input.brake, offTrack };
}

/** Observe physics ticks. Publication is explicit except when crossing the finish line. */
export function createRecorder(game: GameState, onRecording: SaveRecording) {
  let frames = [capture(game, INPUT_IDLE, 0)];
  let result = game.lastResultId;
  let dirty = false;

  function append(frame: Frame) {
    frames.push(frame);
    if (frames.length > MAX_FRAMES) frames.shift();
    dirty = true;
  }

  function publish(complete = false) {
    if (!dirty) return;
    const start = frames[0].t;
    onRecording(frames.map((frame) => ({ ...frame, t: frame.t - start })), complete && start === 0);
    dirty = false;
  }

  function reset(input: Readonly<InputState> = INPUT_IDLE) {
    frames = [capture(game, input, 0)];
    result = game.lastResultId;
    dirty = false;
  }

  function observe(input: Readonly<InputState>) {
    if (result !== game.lastResultId && game.lastLap !== null) {
      // The engine already carried the fractional remainder into the next lap.
      const finish = capture(game, input, game.lastLap);
      if (game.lastLapValid) finish.progress = 1;
      append(finish);
      publish(game.lastLapValid === true);
      reset(input);
    } else if (game.lapStarted) {
      const time = Math.floor(game.elapsed * HZ + 1e-7) / HZ;
      if (time > frames[frames.length - 1].t) append(capture(game, input, time));
    }
  }

  return { observe, publish, reset };
}

// Compact static payload. Coordinates in decimetres, speed in cm/s, pedal and road bits.
export function encodeLap(frames: Frame[]) {
  return frames.map((f) => [
    Math.floor(f.t * 1000 + 1e-7), Math.round(f.x * 10), Math.round(f.y * 10), Math.round(f.speed * 100),
    Math.round(f.progress * 100_000), Math.round(f.steering * 1000),
    Number(f.throttle) | (Number(f.brake) << 1) | (Number(f.offTrack) << 2),
  ]);
}

/** Only the bundled reference lap passes through this decoder. Player runs stay in memory. */
export function parseLap(data: unknown): Frame[] {
  if (!Array.isArray(data) || data.length < 2 || data.length > MAX_FRAMES) throw new Error('Invalid lap length');
  return data.map((row, index) => {
    if (!Array.isArray(row) || row.length !== 7 || !row.every(Number.isSafeInteger)) throw new Error('Invalid lap sample');
    const [ms, dx, dy, velocity, distance, turn, flags] = row;
    const t = ms / 1000;
    const x = dx / 10;
    const y = dy / 10;
    const speed = velocity / 100;
    const progress = distance / 100_000;
    const steering = turn / 1000;
    const atFinish = index === data.length - 1;
    const validTime = atFinish
      ? t >= MIN_LAP_TIME && t > (index - 1) / HZ && t <= index / HZ && progress === 1
      : t === index / HZ;
    if (!validTime || flags < 0 || flags > 7 || Math.abs(steering) > 1 || progress < 0 || progress > 1
      || x < TRACK_VIEW.x || x > TRACK_VIEW.x + TRACK_VIEW.width || y < TRACK_VIEW.y || y > TRACK_VIEW.y + TRACK_VIEW.height
      || speed < -MAX_REVERSE_SPEED || speed > MAX_SPEED) throw new Error('Lap sample out of range');
    return { t, x, y, speed, progress, steering, throttle: Boolean(flags & 1), brake: Boolean(flags & 2), offTrack: Boolean(flags & 4) };
  });
}
