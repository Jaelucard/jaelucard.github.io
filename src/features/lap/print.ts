import { monogram } from '../../components/LogoButton';
import { carImage, currentCar, monzaStars } from '../garage/cars';
import { TRACK } from '../marina-bay/track';
import { clock, speedKmh } from './signals';
import type { Frame } from './telemetry';

const red = '#e8112d';
const paper = '#f5f2ec';
const carbon = '#141212';

// A print is composed from the entire recording, including a partial player run.
// Neither the driver's trace nor the resulting PNG ever leaves the browser.
export async function makePrint(frames: Frame[], own: boolean): Promise<Blob> {
  const car = new Image();
  const selection = currentCar();
  car.src = carImage(selection, 1800);
  await Promise.all([car.decode(), document.fonts.load('900 120px Archivo'), document.fonts.load('600 24px "IBM Plex Mono"')]);
  const canvas = document.createElement('canvas');
  canvas.width = 1500;
  canvas.height = 2000;
  const context = canvas.getContext('2d');
  if (!context) throw new Error('Print unavailable');
  const ctx = context;

  function label(text: string, x: number, y: number, align: CanvasTextAlign = 'left') {
    ctx.textAlign = align;
    ctx.font = '600 27px "IBM Plex Mono", monospace';
    ctx.fillText(text, x, y);
  }

  function display(text: string, x: number, baseline: number, width: number, height: number) {
    ctx.save();
    ctx.font = '900 200px Archivo, sans-serif';
    ctx.textAlign = 'left';
    const metrics = ctx.measureText(text);
    ctx.translate(x, baseline);
    ctx.scale(width / metrics.width, height / metrics.actualBoundingBoxAscent);
    ctx.fillText(text, 0, 0);
    ctx.restore();
  }

  const logo = new Path2D(monogram);
  ctx.fillStyle = paper;
  ctx.fillRect(0, 0, 1500, 2000);
  ctx.fillStyle = red;
  ctx.fillRect(0, 0, 1500, 18);
  ctx.fillStyle = carbon;
  ctx.save();
  ctx.translate(78, 73);
  ctx.scale(.13, .13);
  ctx.fill(logo, 'evenodd');
  ctx.restore();
  label('JARROD LOW   /   ARCADE CLUB', 202, 117);
  label('SINGAPORE   /   01°17′ N   103°51′ E', 1420, 117, 'right');
  ctx.fillRect(80, 175, 1340, 3);
  display('MARINA', 65, 450, 1370, 232);
  ctx.fillStyle = red;
  display('BAY', 65, 715, 792, 230);
  ctx.fillStyle = carbon;
  ctx.save();
  ctx.translate(993, 491);
  ctx.transform(1, 0, -.32, 1, 0, 0);
  for (let y = 0; y < 3; y++) {
    for (let x = 0; x < 10; x++) if ((x + y) % 2 === 0) ctx.fillRect(x * 43, y * 43, 43, 43);
  }
  ctx.restore();
  label('4.927 KM   /   19 TURNS', 1415, 705, 'right');

  // Each stroke is the measured speed curve reshaped by steering input.
  const last = frames[frames.length - 1];
  ctx.strokeStyle = red;
  ctx.lineWidth = 1.8;
  ctx.lineJoin = 'round';
  const samples = frames.filter((_, i) => i % Math.max(1, Math.floor(frames.length / 180)) === 0);
  if (samples.at(-1) !== last) samples.push(last);
  for (let row = 0; row < 25; row++) {
    ctx.beginPath();
    for (const frame of samples) {
      const x = frame.t / last.t * 1500;
      const y = 953 + row * 16 - speedKmh(frame) * .5 + frame.steering * (row - 12) * 6;
      ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  ctx.save();
  ctx.translate(38, 833);
  ctx.scale(1424 / 2172, 1424 / 2172);
  ctx.drawImage(car, 0, 0, 2172, 724);
  if (selection.id === 'sf26-monza') {
    ctx.fillStyle = 'white';
    ctx.fill(new Path2D(monzaStars));
  }
  ctx.restore();

  ctx.fillStyle = carbon;
  ctx.fillRect(0, 1395, 1500, 605);
  ctx.fillStyle = paper;
  label(own ? 'YOUR RUN' : 'SIMULATED LAP', 80, 1488);
  display(clock(last.t), 78, 1647, 678, 106);
  const peak = Math.max(...frames.map(speedKmh));
  label(`RECORDING TIME    /    PEAK ${peak} KM/H`, 80, 1710);
  ctx.save();
  ctx.translate(898, 1475);
  ctx.scale(.36, .36);
  ctx.lineCap = 'round';
  ctx.lineWidth = 24;
  ctx.strokeStyle = '#716b67';
  ctx.beginPath();
  for (const p of TRACK.points) ctx.lineTo(p.x, p.y);
  ctx.stroke();
  ctx.strokeStyle = red;
  ctx.beginPath();
  for (const p of frames) ctx.lineTo(p.x, p.y);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(last.x, last.y, 32, 0, 2 * Math.PI);
  ctx.fill();
  ctx.restore();
  ctx.fillRect(80, 1870, 1340, 2);
  label(`${selection.year}   /   FERRARI ${selection.model.toUpperCase()}`, 80, 1945);
  label('JARRODLOW.COM', 1420, 1945, 'right');
  return new Promise((resolve, reject) => canvas.toBlob(blob => {
    if (blob) resolve(blob);
    else reject(new Error('PNG encoding failed'));
  }, 'image/png'));
}
