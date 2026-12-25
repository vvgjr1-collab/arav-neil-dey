// Writes the rendered page into dist/index.html, so crawlers and link
// previews get the full content without running JavaScript.
import { readFile, writeFile, rm } from 'node:fs/promises'
import { render } from '../.ssr/entry-server.js'

const file = new URL('../dist/index.html', import.meta.url)
const html = await readFile(file, 'utf8')
const slot = '<div id="root"></div>'
if (!html.includes(slot)) throw new Error('prerender: #root not found in dist/index.html')
await writeFile(file, html.replace(slot, () => `<div id="root">${render()}</div>`))
await rm(new URL('../.ssr', import.meta.url), { recursive: true, force: true })
console.log('prerendered dist/index.html')
