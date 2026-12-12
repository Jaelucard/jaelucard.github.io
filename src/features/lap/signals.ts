import { TRACK } from '../marina-bay/track.ts';
import type { Frame } from './telemetry.ts';

export const speedKmh = (frame: Frame) => Math.round(Math.abs(frame.speed) * 3.6);
export const pad = (value: number) => String(value).padStart(2, '0');

export function clock(seconds: number) {
  const tenths = Math.floor(seconds * 10 + 1e-7);
  return `${pad(Math.floor(tenths / 600))}:${pad(Math.floor(tenths / 10) % 60)}.${tenths % 10}`;
}

export function landmark(frame: Frame) {
  const next = TRACK.turns.find(turn => turn.progress >= frame.progress);
  return next ? `T${pad(next.number)}` : 'Line';
}

export function pedal(frame: Frame) {
  if (frame.brake) return frame.speed < 0 ? 'Reverse' : 'Brake';
  return frame.throttle ? 'Throttle' : 'Coast';
}

export function radio(frame: Frame, style: 'brief' | 'full') {
  const speed = speedKmh(frame);
  const next = landmark(frame);
  const action = pedal(frame);
  if (style === 'brief') return `${next}. ${speed} km/h. ${action}.`;
  const place = next === 'Line' ? 'the finish line' : `turn ${Number(next.slice(1))}`;
  const verbs = { Throttle: 'on the throttle', Brake: 'on the brakes', Reverse: 'reversing', Coast: 'coasting' };
  return `You’re ${verbs[action]} at ${speed} kilometres per hour. Next up is ${place}.`;
}

export function features(text: string) {
  const words = text.match(/[\p{L}\p{N}]+(?:['’][\p{L}\p{N}]+)*/gu) ?? [];
  const letters = words.join('').replace(/['’]/g, '').length;
  return {
    words: words.length,
    average: words.length ? (letters / words.length).toFixed(1) : '0.0',
    digits: text.match(/\d/g)?.length ?? 0,
    punctuation: text.match(/\p{P}/gu)?.length ?? 0,
  };
}

export type Fault = 'Clean' | 'Wrong unit' | 'Stale call';

// Local, deliberately fallible text fixtures. Read the actual message back
// instead of inferring a pass/fail from the fault switch.
export function inspectCall(frames: Frame[], index: number, fault: Fault) {
  const expected = frames[index];
  const sample = frames[fault === 'Stale call' ? Math.max(0, index - 10) : index];
  let message = radio(sample, 'brief');
  if (fault === 'Wrong unit') {
    message = message.replace(/\d+ km\/h/, `${Math.round(Math.abs(sample.speed))} km/h`);
  }
  const [location, speed, action] = message.split('. ');
  const checks = [
    { field: 'Next', want: landmark(expected), got: location },
    { field: 'Speed', want: `${speedKmh(expected)} km/h`, got: speed },
    { field: 'Pedal', want: pedal(expected), got: action.replace(/\.$/, '') },
  ];
  return { message, checks, passed: checks.every(check => check.got === check.want) };
}

// A scripted radio extraction example. Both prompts read the same frame.
// Recovering two missing fields can still hide a newly lost one.
export function compareExtraction(frame: Frame, keepPedal: boolean) {
  const target = [landmark(frame), speedKmh(frame) + ' km/h', pedal(frame)];
  const baseline = ['–', '–', target[2]];
  const revision = [target[0], target[1], keepPedal ? target[2] : '–'];
  const rows = ['Next', 'Speed', 'Pedal'].map((field, i) => ({
    field, expected: target[i], before: baseline[i], after: revision[i],
    lost: baseline[i] === target[i] && revision[i] !== target[i],
  }));
  return {
    rows,
    before: rows.filter(row => row.before === row.expected).length,
    after: rows.filter(row => row.after === row.expected).length,
    accepted: !rows.some(row => row.lost),
  };
}

export function nextTurnIndex(frames: Frame[], index: number, direction: 1 | -1) {
  // Find actual transitions in the recording, even if the car turns back.
  const step = (i: number) => landmark(frames[i]) !== landmark(frames[i - 1]);
  for (let i = index + direction; i > 0 && i < frames.length; i += direction) {
    if (step(i)) return i;
  }
  return direction === 1 ? frames.length - 1 : 0;
}
