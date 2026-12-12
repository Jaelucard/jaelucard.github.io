import { createGame, SIMULATION_STEP, updateGame } from '../marina-bay/simulation.ts';
import { projectToTrack, sampleTrack } from '../marina-bay/track.ts';
import { createRecorder, MAX_SECONDS, type Frame } from './telemetry.ts';

function angle(radians: number) {
  return Math.atan2(Math.sin(radians), Math.cos(radians));
}

/** Build-time drive using the same look-ahead controller as the full-lap browser test. */
export function referenceLap(): Frame[] {
  const game = createGame();
  let frames: Frame[] = [];
  const recorder = createRecorder(game, (recording) => { frames = recording; });
  for (let tick = 0; tick < MAX_SECONDS / SIMULATION_STEP && !game.lastResultId; tick++) {
    const position = projectToTrack(game.x, game.y);
    const target = sampleTrack(position.s + Math.max(12, Math.abs(game.speed) * 0.45));
    const turn = angle(Math.atan2(target.y - game.y, target.x - game.x) - game.heading);
    const curvature = Math.abs(angle(sampleTrack(position.s + 35).angle - position.angle));
    const targetSpeed = curvature > 0.6 ? 20 : curvature > 0.25 ? 35 : 62;
    const input = {
      throttle: game.speed < targetSpeed, brake: game.speed > targetSpeed + 2,
      left: turn < -0.025, right: turn > 0.025,
    };
    updateGame(game, input, SIMULATION_STEP);
    recorder.observe(input);
  }
  if (!game.lastLapValid || !frames.length) throw new Error('Marina Bay reference driver did not complete a valid lap');
  return frames;
}
