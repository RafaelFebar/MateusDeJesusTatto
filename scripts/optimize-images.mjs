import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { mkdir } from 'node:fs/promises'
import sharp from 'sharp'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const publicDirectory = path.join(root, 'public')
const sourceDirectory = path.join(root, 'assets', 'source-images')

const source = (...segments) => path.join(sourceDirectory, ...segments)
const output = (...segments) => path.join(publicDirectory, ...segments)

async function optimize(input, destination, width, quality) {
  await mkdir(path.dirname(destination), { recursive: true })
  await sharp(input)
    .rotate()
    .resize({ width, withoutEnlargement: true })
    .webp({ quality, alphaQuality: quality })
    .toFile(destination)
}

const aboutImages = [
  'DSC01186.JPG.jpeg',
  'IMG_0375.JPG.jpeg',
  'IMG_0376.JPG.jpeg',
  'IMG_0537.JPG.jpeg',
  'IMG_9808.PNG',
]

const portfolioImages = [
  'DSC01068.JPG.jpeg',
  'DSC07476.JPG.jpeg',
  'DSC07477.JPG.jpeg',
  'DSC07837.JPG.jpeg',
  'DSC07852.JPG.jpeg',
  'DSC08049.JPG.jpeg',
  'DSC08420.JPG.jpeg',
  'DSC08864.JPG.jpeg',
]

await Promise.all([
  optimize(source('Banner', 'banner.png'), output('Banner', 'banner.webp'), 1600, 78),
  optimize(source('FotosMateus', 'SemFundo.png'), output('FotosMateus', 'SemFundo.webp'), 1000, 82),
  optimize(source('logo', 'logo.png'), output('logo', 'logo.webp'), 320, 82),
  ...aboutImages.map((file) => optimize(
    source('FotosMateus', file),
    output('FotosMateus', `${path.parse(file).name}.webp`),
    1200,
    78,
  )),
  ...portfolioImages.flatMap((file) => [
    optimize(
      source('Portfolio', file),
      output('Portfolio', 'thumbs', `${path.parse(file).name}.webp`),
      720,
      72,
    ),
    optimize(
      source('Portfolio', file),
      output('Portfolio', 'full', `${path.parse(file).name}.webp`),
      1600,
      82,
    ),
  ]),
])
