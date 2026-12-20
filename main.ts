import { cp, mkdir } from 'node:fs/promises'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { buildDossier } from './vendor/makefun-game.ts'

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || process.env.OUTPUT_DIR || '/output'
await mkdir(outputDir, { recursive: true })

// Keep both input paths anchored to this entry point across launch directories.
const gameDir = fileURLToPath(new URL('./game/', import.meta.url))
const screenshotsDir = fileURLToPath(new URL('./screenshots/', import.meta.url))

await cp(gameDir, join(outputDir, 'game'), { recursive: true })
await cp(screenshotsDir, join(outputDir, 'screenshots'), { recursive: true })

await buildDossier(outputDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
})
