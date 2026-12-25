import sharp from 'sharp';
import { mkdir, readdir, writeFile } from 'node:fs/promises';

await mkdir('public/images', { recursive: true });
await mkdir('src/data', { recursive: true });
const photos = {};
// Only correct shots that need it. Keep the original framing and aspect ratio.
const corrections = {
  'hero-van': { brightness: 1.025 },
  'furniture-packing': { brightness: 1.045 },
  'van-interior': { brightness: 1.06 },
  'loading-boxes': { brightness: 1.03 },
  'moving-fridge': { saturation: 0.97 },
  'sofa-apartment': { brightness: 1.04, saturation: 0.96 },
  'customer-delivery': { brightness: 1.02 },
};
for (const file of await readdir('images')) {
  if (!/\.(jpe?g|png|webp)$/i.test(file)) continue;
  const name = file.toLowerCase().split(/[.,]/)[0];
  if (!/^[a-z0-9-]+$/.test(name) || photos[name]) throw Error(file);
  const input = sharp('images/' + file).rotate();
  const { width, height } = (await input.metadata()).autoOrient;
  if (corrections[name]) input.modulate(corrections[name]);
  const large = [
    'hero-van',
    'loading-sofa',
    'van-mountain',
    'van-interior',
    'moving-chair',
    'furniture-packing',
  ].includes(name);
  const widths = [
    ...new Set(
      [480, ...(name === 'hero-van' ? [720] : []), 800, 1200, large ? width : 960]
        .filter((w) => w <= width && (large || w <= 960))
        .concat(Math.min(width, large ? width : 960)),
    ),
  ].sort((a, b) => a - b);
  photos[name] = { width, height, widths };
  for (const w of widths) {
    const photo = input.clone().resize({ width: w, withoutEnlargement: true });
    const path = 'public/images/' + name + '-' + w;
    const priority = name === 'hero-van';
    await photo
      .clone()
      .webp({ quality: priority ? 86 : 80 })
      .toFile(path + '.webp');
    await photo
      .clone()
      .avif({ quality: priority ? (w <= 720 ? 55 : 62) : 54, effort: 4 })
      .toFile(path + '.avif');
  }
  if (name === 'hero-van')
    await input
      .clone()
      .resize(1200)
      .jpeg({ quality: 84, mozjpeg: true })
      .toFile('public/share.jpg');
}
await writeFile('src/data/images.json', JSON.stringify(photos, null, 2) + '\n');

// Remove the white JPEG background. Keep the original silhouette and red ink.
const { data, info } = await sharp('brand/logo.jpeg')
  .removeAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });
for (const dark of [false, true]) {
  const rgba = Buffer.alloc(info.width * info.height * 4);
  for (let i = 0, j = 0; i < data.length; i += 3, j += 4) {
    const [r, g, b] = [data[i], data[i + 1], data[i + 2]];
    const alpha = Math.min(1, Math.max(0, (246 - Math.min(g, b)) / 221));
    if (!alpha) continue;
    const white = dark && r - g < 48;
    for (const c of [0, 1, 2])
      rgba[j + c] = white ? 255 : Math.max(0, 255 - (255 - data[i + c]) / alpha);
    rgba[j + 3] = 255 * alpha;
  }
  const logo = sharp(rgba, { raw: { width: info.width, height: info.height, channels: 4 } });
  await logo
    .clone()
    .resize(528)
    .png({ palette: true })
    .toFile(dark ? 'public/logo-dark.png' : 'public/logo.png');
  if (!dark)
    await logo
      .clone()
      .extract({ left: 38, top: 40, width: 700, height: 430 })
      .resize(64, 64, { fit: 'contain', background: '#fff' })
      .png()
      .toFile('public/favicon.png');
}
