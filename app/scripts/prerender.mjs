// Puts the rendered page into dist/index.html, so it can be read without JavaScript.
import { readFile, rm, writeFile } from 'node:fs/promises'

const { render } = await import('../.prerender/entry-server.js')
const file = new URL('../dist/index.html', import.meta.url)
const html = await readFile(file, 'utf8')
const marker = '<!--app-->'
if (!html.includes(marker)) throw new Error(`dist/index.html has no ${marker}`)
await writeFile(file, html.replace(marker, () => render()))
await rm(new URL('../.prerender', import.meta.url), { recursive: true })
