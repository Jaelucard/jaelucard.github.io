import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { referenceLap } from '../src/features/lap/reference.ts';
import { encodeLap } from '../src/features/lap/telemetry.ts';
import { projects } from '../src/features/projects/projects.ts';

const read = name => readFileSync('out/' + name, 'utf8');
const origin = 'https://' + read('CNAME').trim();
for (const path of ['/', '/rascasse/']) {
  const html = read(path.slice(1) + 'index.html');
  assert(html.includes('rel="canonical" href="' + origin + path + '"'), path);
}
const home = read('index.html').split('<script>self.__next_f')[0];
const sections = [...home.matchAll(/<section\b[^>]*\bid="([^"]+)"/g)].map(match => match[1]);
assert(sections.includes('radio'));
assert.equal(sections[sections.indexOf('radio') + 1], 'marina-bay');
const game = home.match(/<section id="marina-bay"[^>]*>(.*?)<\/section>/s)?.[1];
assert.match(game, /Start your lap/);
assert.match(game, /<svg/);
assert.match(game, /href="https:\/\/github.com\/bacinger\/f1-circuits"/);
assert.doesNotMatch(game, /<canvas/);
for (const project of projects) {
  for (const href of [project.link, project.evidence?.href].filter(Boolean)) {
    assert(home.includes('href="' + href + '"'), href);
  }
}
assert.deepEqual(JSON.parse(read('reference-lap.json')), JSON.parse(JSON.stringify(encodeLap(referenceLap()))));
