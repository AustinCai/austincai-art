// Builds public/images/web/: the copies of the art the site displays.
//
// Many uploads carry a black frame baked into the file, uneven from side to
// side. Each copy has that frame trimmed off. A work photographed on a black
// ground (the frame is really the backdrop) is trimmed to the object and then
// given an even black margin instead, so the object sits centred.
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

  const framed = top > 0 || left > 0 || bottom < h - 1 || right < w - 1;
  const onGround =
    framed && Math.min(row(top), row(bottom), col(left), col(right)) >= GROUND;
  if (framed && !onGround) {
    // a frame: cut a little past it
    if (top > 0) top += INSET;
    if (left > 0) left += INSET;
    if (bottom < h - 1) bottom -= INSET;
    if (right < w - 1) right -= INSET;
  }

  let image = source.extract({ left, top, width: right - left + 1, height: bottom - top + 1 });
  if (onGround) {
    const pad = Math.round(MARGIN * Math.max(right - left + 1, bottom - top + 1));
    // the ground colour, sampled from the trimmed-off corner
    const i = 0;
    const background = { r: data[i], g: data[i + 1], b: data[i + 2] };
    image = sharp(await image.toBuffer()).extend({ top: pad, bottom: pad, left: pad, right: pad, background });
  }

  const out = `public/images/${webPath(path)}`;
  await mkdir(dirname(out), { recursive: true });
  await image
    .resize({ width: 2000, height: 2000, fit: "inside", withoutEnlargement: true })
    .jpeg({ quality: 80, mozjpeg: true })
    .toFile(out);

  const kind = onGround ? "object on black, re-margined" : framed ? "frame trimmed" : "no frame";
  console.log(`${path}: ${kind} (cut t${top} b${h - 1 - bottom} l${left} r${w - 1 - right})`);
}
