import { cpSync, mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { buildDossier } from './vendor/makefun-game.ts'

const output = process.env.MAKEFUN_OUTPUT_DIR || process.env.OUTPUT_DIR || '/output'
mkdirSync(output, { recursive: true })

const game = new URL('./game', import.meta.url)
const screenshots = new URL('./screenshots', import.meta.url)

cpSync(game, join(output, 'game'), { recursive: true })
cpSync(screenshots, join(output, 'screenshots'), { recursive: true })

const dossier = buildDossier(output, {
  text_max_bytes: 163840,
  screenshots: {
    max: 4,
    max_bytes: 262144,
  },
  game_max_files: 993,
  game_max_bytes: 50331648,
})

writeFileSync(join(output, 'dossier.json'), dossier)
