import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';
import test from 'node:test';
import { projects } from '../src/features/projects/projects.ts';
import { projectSkills, skillGroups } from '../src/features/skills/skills.ts';
import { experience } from '../src/features/experience/experience.ts';
import { INTRO_VIDEOS } from '../src/config/intro.ts';
import { films, showreel, media, cuts } from '../src/app/rascasse/films.ts';
import { cars, carImage } from '../src/features/garage/cars.ts';

function asset(path) {
  assert.match(path, /^\/(assets|media)\//);
  assert(!path.includes('..'));
  assert(statSync('public' + path).size > 0, path);
}

test('each round has a distinct replay, evidence and a valid skill mapping', () => {
  for (const key of ['id', 'round', 'instrument']) {
    assert.equal(new Set(projects.map(p => p[key])).size, projects.length, key);
  }
  assert.deepEqual(Object.keys(projectSkills).sort(), projects.map(p => p.id).sort());
  const skills = new Set(skillGroups.flatMap(group => group.skills));
  for (const [index, p] of projects.entries()) {
    assert.equal(p.round, String(index + 1).padStart(2, '0'));
    for (const skill of projectSkills[p.id]) assert(skills.has(skill), skill);
    for (const href of [p.link, p.evidence?.href].filter(Boolean)) assert.equal(new URL(href).protocol, 'https:');
    assert(p.exampleLabel.trim());
    if (p.media.kind === 'image') {
      assert.match(p.media.src, /^\/assets\/projects\/.+\.webp$/);
      asset(p.media.src);
      assert(p.media.alt.trim());
    } else assert(p.media.context.trim() && p.media.value.trim());
  }
  assert.equal(new Set(experience.map(job => job.position)).size, experience.length);
});

test('studio catalogue, reel cut order and poster references resolve', () => {
  assert.equal(new Set([...films, showreel].map(f => f.id)).size, films.length + 1);
  for (const film of [...films, showreel]) {
    asset(media + '/' + film.id + '.mp4');
    asset(media + '/' + (film.poster ?? film.id) + '.webp');
    assert.match(film.duration, /^\d{2}:[0-5]\d$/);
  }
  asset(media + '/preview.mp4');
  assert.equal(cuts[0].start, 0);
  for (const [i, cut] of cuts.entries()) {
    assert(cut.label.trim());
    if (i) assert(cut.start > cuts[i - 1].start);
  }
});

test('intro variants, car illustrations and license notices ship together', () => {
  for (const video of Object.values(INTRO_VIDEOS)) {
    for (const files of Object.values(video.media)) Object.values(files).forEach(asset);
    if (video.handoffTimeSec !== null) assert(video.handoffTimeSec > 0 && video.handoffTimeSec < video.durationSec);
  }
  for (const car of cars) for (const width of [480, 900, 1320, 1800]) asset(carImage(car, width));
  for (const name of ['archivo', 'ibm-plex-mono']) {
    assert.match(readFileSync('public/assets/fonts/' + name + '-ofl.txt', 'utf8'), /SIL OPEN FONT LICENSE/i);
  }
  assert.match(readFileSync('public/assets/marina-bay/LICENSE.txt', 'utf8'), /Tomislav Bacinger/);
  assert.equal(readFileSync('public/CNAME', 'utf8').trim(), readFileSync('CNAME', 'utf8').trim());
});
