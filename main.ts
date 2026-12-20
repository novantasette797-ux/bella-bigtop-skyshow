import { buildDossier } from './vendor/makefun-game.ts'
import { cpSync, mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const out = process.env.MAKEFUN_OUTPUT_DIR || process.env.OUTPUT_DIR || '/output'
mkdirSync(out, { recursive: true })
// Resolve sources independently of the runner's working directory.
cpSync(new URL('./game', import.meta.url), join(out, 'game'), { recursive: true })
cpSync(new URL('./screenshots', import.meta.url), join(out, 'screenshots'), { recursive: true })

const dossier = buildDossier(out, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648
})
writeFileSync(join(out, 'dossier.json'), dossier)
