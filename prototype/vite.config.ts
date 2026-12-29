import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'

// One self-contained file, so the same build works on a dev server or as an artifact.
export default defineConfig({
  plugins: [react(), viteSingleFile()],
  build: { target: 'esnext', cssTarget: 'esnext' },
})
