import { execFileSync } from 'node:child_process';
import assert from 'node:assert/strict';
import { projects } from '../src/features/projects/projects.ts';
import { films, showreel, media, cuts } from '../src/app/rascasse/films.ts';
import { cars, carImage } from '../src/features/garage/cars.ts';

function probe(path) {
  return JSON.parse(execFileSync('ffprobe', ['-v', 'error', '-select_streams', 'v:0',
    '-show_entries', 'stream=width,height,duration', '-of', 'json', 'public' + path])).streams[0];
}

function dimensions(path, w, h) {
  const { width, height } = probe(path);
  assert.deepEqual([width, height], [w, h], path);
}

for (const { media: m } of projects) if (m.kind === 'image') dimensions(m.src, m.width, m.height);
for (const car of cars) for (const w of [480, 900, 1320, 1800]) {
  const { width, height } = probe(carImage(car, w));
  assert.equal(width, w, car.id);
  assert(Math.abs(3 * height / width - 1) <= 0.01, car.id);
}
const duration = id => Number(probe(media + '/' + id + '.mp4').duration);
for (const film of [...films, showreel]) {
  const [minutes, seconds] = film.duration.split(':').map(Number);
  assert.equal(Math.floor(duration(film.id)), minutes * 60 + seconds, film.id);
}
const end = duration(showreel.id);
assert(Math.abs(end - duration('preview')) < 0.05, 'Preview and showreel lengths diverge');
assert(cuts.at(-1).start < end, 'Last cut outside reel');
