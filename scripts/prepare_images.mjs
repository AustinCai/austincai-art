// Builds public/images/web/: the copies of the art the site displays.
//
// Many uploads carry a black frame baked into the file, uneven from side to
// side. Each copy has that frame trimmed and redrawn at one even width: the
// width of the gutters between the panels of a composite, so frame and gutters
// match, or a set share of the long side when there are no gutters. A work
// photographed on a black ground (the frame is really the backdrop) is trimmed
// to the object and given a wider even margin, so the object sits centred.
// Copies are JPEGs at most 2000px on the long side; the originals in
// public/images/ are never touched.
//
//   node scripts/prepare_images.mjs
import { mkdir, rm } from "node:fs/promises";
import { dirname } from "node:path";
import sharp from "sharp";
import { webPath, works } from "../src/data/works.ts";

const DARK = 40; // a pixel is frame if every channel is below this
const LINE = 0.97; // a row or column is frame if this share of it is dark
const GROUND = 0.6; // past the frame, edges this dark mean an object on a black ground
const INSET = 2; // extra pixels taken past a frame, to drop JPEG ringing at its edge
const MARGIN = 0.08; // the even margin around an object on a black ground, of its long side
const BORDER = 0.02; // the redrawn frame when a work has no gutters, of its long side
const THIN = 0.01; // a frame thinner than this share of the long side is an edge artifact, not a frame

const paths = new Set();
for (const work of works) {
  if (work.cover) paths.add(work.cover);
  for (const image of work.images) {
    paths.add(image.src);
    // the contact sheet links straight to the original; everything else shows `full` large
    if (image.full && work.slug !== "doodles") paths.add(image.full);
  }
}

await rm("public/images/web", { recursive: true, force: true });

for (const path of paths) {
  const source = sharp(`public/images/${path}`).removeAlpha();
  const { data, info } = await source.clone().raw().toBuffer({ resolveWithObject: true });
  const { width: w, height: h, channels: c } = info;
  const dark = (x, y) => {
    const i = (y * w + x) * c;
    return data[i] < DARK && data[i + 1] < DARK && data[i + 2] < DARK;
  };
  const share = (len, at) => {
    let n = 0;
    for (let k = 0; k < len; k++) n += at(k);
    return n / len;
  };
  const row = (y) => share(w, (x) => dark(x, y));
  const col = (x) => share(h, (y) => dark(x, y));

  let top = 0, bottom = h - 1, left = 0, right = w - 1;
  while (top < bottom && row(top) >= LINE) top++;
  while (bottom > top && row(bottom) >= LINE) bottom--;
  while (left < right && col(left) >= LINE) left++;
  while (right > left && col(right) >= LINE) right--;

  const thickest = Math.max(top, left, h - 1 - bottom, w - 1 - right);
  const framed = thickest > 0;
  const realFrame = thickest >= THIN * Math.max(w, h);
  const onGround =
    framed && Math.min(row(top), row(bottom), col(left), col(right)) >= GROUND;
  if (framed && !onGround) {
    // a frame: cut a little past it
    if (top > 0) top += INSET;
    if (left > 0) left += INSET;
    if (bottom < h - 1) bottom -= INSET;
    if (right < w - 1) right -= INSET;
  }

  // the widest run of all-dark lines inside the trimmed box: a composite's gutter
  const gutter = () => {
    let best = 0;
    for (const [from, to, dark] of [
      [top, bottom, row],
      [left, right, col],
    ]) {
      let run = 0;
      for (let k = from; k <= to; k++) {
        run = dark(k) >= LINE ? run + 1 : 0;
        best = Math.max(best, run);
      }
    }
    return best;
  };

  const long = Math.max(right - left + 1, bottom - top + 1);
  let pad = 0;
  if (onGround) pad = Math.round(MARGIN * long);
  else if (realFrame) pad = gutter() || Math.round(BORDER * long);

  // Each step is written out before the next: sharp otherwise runs resize
  // before extend, whatever order the calls are made in, and the margin would
  // be added at the reduced size.
  const lossless = { compressionLevel: 0 };
  let buffer = await source
    .extract({ left, top, width: right - left + 1, height: bottom - top + 1 })
    .png(lossless)
    .toBuffer();
  if (pad > 0) {
    // the frame's own colour, sampled from the trimmed-off corner
    const background = { r: data[0], g: data[1], b: data[2] };
    buffer = await sharp(buffer)
      .extend({ top: pad, bottom: pad, left: pad, right: pad, background })
      .png(lossless)
      .toBuffer();
  }

  const out = `public/images/${webPath(path)}`;
  await mkdir(dirname(out), { recursive: true });
  await sharp(buffer)
    .resize({ width: 2000, height: 2000, fit: "inside", withoutEnlargement: true })
    .jpeg({ quality: 80, mozjpeg: true })
    .toFile(out);

  const kind = onGround
    ? `object on black, even ${pad}px margin`
    : realFrame
      ? `frame redrawn at an even ${pad}px`
      : framed
        ? "thin edge trimmed"
        : "no frame";
  console.log(`${path}: ${kind} (cut t${top} b${h - 1 - bottom} l${left} r${w - 1 - right})`);
}
