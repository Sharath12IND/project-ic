import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import sizeOf from 'image-size'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const galleryDir = path.join(__dirname, '..', 'public', 'gallery')
const outputFilePath = path.join(__dirname, '..', 'lib', 'gallery-data.json')

console.log("Scanning gallery directory for images...")

let files = []
try {
  files = fs.readdirSync(galleryDir)
} catch (err) {
  console.error("Error reading gallery directory:", err.message)
  process.exit(1)
}

const allowedExtensions = ['.jpg', '.jpeg', '.png', '.webp', '.gif']
const media = []

for (const file of files) {
  const ext = path.extname(file).toLowerCase()
  if (allowedExtensions.includes(ext)) {
    try {
      const filePath = path.join(galleryDir, file)
      const dimensions = sizeOf(filePath)
      
      media.push({
        url: `/gallery/${file}`,
        width: dimensions.width || 1600,
        height: dimensions.height || 1067
      })
      console.log(`✓ Processed: ${file} (${dimensions.width}x${dimensions.height})`)
    } catch (err) {
      console.error(`✗ Error reading dimensions for ${file}:`, err.message)
    }
  } else if (ext === '.mp4' || ext === '.webm') {
    media.push({
      url: `/gallery/${file}`,
      width: 1920,
      height: 1080
    })
    console.log(`✓ Added Video: ${file}`)
  }
}

// Sort numerically if possible
media.sort((a, b) => {
  const aName = path.basename(a.url, path.extname(a.url))
  const bName = path.basename(b.url, path.extname(b.url))
  const aNum = parseInt(aName, 10)
  const bNum = parseInt(bName, 10)
  if (!isNaN(aNum) && !isNaN(bNum)) return aNum - bNum
  return a.url.localeCompare(b.url)
})

fs.writeFileSync(outputFilePath, JSON.stringify(media, null, 2))
console.log(`\nSuccess! Wrote ${media.length} items to lib/gallery-data.json`)
