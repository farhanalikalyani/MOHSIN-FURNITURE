/**
 * Makes a line drawing from a photo, for the comparison slider.
 *   node scripts/trace-photo.mjs kitchen-walnut-1 kitchen-walnut-drawing
 * Then run `npm run images` and describe the drawing in src/data/photos.ts.
 */
import sharp from 'sharp'

const [from, to] = process.argv.slice(2)
if (!from || !to) throw new Error('Usage: node scripts/trace-photo.mjs <photo> <new-name>')
const { width: full } = await sharp(`photos/${from}.jpg`).metadata()
const base = await sharp(`photos/${from}.jpg`).resize(Math.min(full, 1600)).greyscale().blur(2).toBuffer()
const edges = (kernel) => sharp(base).convolve({ width: 3, height: 3, kernel }).raw().toBuffer({ resolveWithObject: true })
const [left, right, up, down] = await Promise.all([
  edges([-1, 0, 1, -2, 0, 2, -1, 0, 1]),
  edges([1, 0, -1, 2, 0, -2, 1, 0, -1]),
  edges([-1, -2, -1, 0, 0, 0, 1, 2, 1]),
  edges([1, 2, 1, 0, 0, 0, -1, -2, -1]),
])
const { width, height, channels } = left.info
const out = Buffer.alloc(width * height * 3)
for (let i = 0; i < width * height; i++) {
  const j = i * channels
  const ink = Math.min(1, Math.max(0, (Math.hypot(left.data[j] + right.data[j], up.data[j] + down.data[j]) - 12) / 75))
  out[i * 3] = 244 - ink * 200
  out[i * 3 + 1] = 240 - ink * 206
  out[i * 3 + 2] = 232 - ink * 204
}
await sharp(out, { raw: { width, height, channels: 3 } }).jpeg({ quality: 88 }).toFile(`photos/${to}.jpg`)
console.log(`photos/${to}.jpg written`)
