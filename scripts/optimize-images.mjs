import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { mkdir, readFile } from 'node:fs/promises'
import sharp from 'sharp'
import convert from 'heic-convert'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const publicDirectory = path.join(root, 'public')
const sourceDirectory = path.join(root, 'assets', 'source-images')

const source = (...segments) => path.join(sourceDirectory, ...segments)
const output = (...segments) => path.join(publicDirectory, ...segments)

async function optimize(input, destination, width, quality) {
  const sourceImage = path.extname(input).toLowerCase() === '.heic'
    ? await convert({ buffer: await readFile(input), format: 'JPEG', quality: 1 })
    : input

  await mkdir(path.dirname(destination), { recursive: true })
  await sharp(sourceImage)
    .rotate()
    .resize({ width, withoutEnlargement: true })
    .webp({ quality, alphaQuality: quality })
    .toFile(destination)
}

const aboutImages = [
  'Premiacao-3o-lugar.jpeg',
  'Premio-escultura.jpeg',
  'DSC01186.JPG.jpeg',
  'IMG_0375.JPG.jpeg',
  'IMG_0376.JPG.jpeg',
  'IMG_0537.JPG.jpeg',
  'IMG_9808.PNG',
]

const portfolioImages = [
  'DSC01068.JPG.jpeg',
  'DSC07476.JPG.jpeg',
  'DSC09931.JPG.jpeg',
  'DSC09733.JPG.jpeg',
  'DSC07852.JPG.jpeg',
  'DSC08049.JPG.jpeg',
  'DSC08420.JPG.jpeg',
  'DSC08864.JPG.jpeg',
]

const healedImages = [
  'DSC00584.JPG.jpeg',
  'D6ED00DF-AFC7-4C0B-860E-EED2D76AFF90.PNG',
  'DSC01541.JPG.jpeg',
  'DSC01493.JPG.jpeg',
  'IMG_3967.HEIC',
  'IMG_6181.HEIC',
]

await Promise.all([
  optimize(source('Banner', '956BC90E-BF9B-4ED3-8A27-0EA52E5664D8.PNG'), output('Banner', 'banner.webp'), 1600, 78),
  optimize(source('FotosMateus', 'Mateus.png'), output('FotosMateus', 'Mateus.webp'), 900, 82),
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
  ...healedImages.map((file) => optimize(
    source('Cicatrizadas', file),
    output('Cicatrizadas', `${path.parse(file).name}.webp`),
    1200,
    78,
  )),
])
