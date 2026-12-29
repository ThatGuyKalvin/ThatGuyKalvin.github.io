import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  plugins: [react()],
  // First of the month: the page and its pre-rendered HTML must agree on the date.
  define: { __BUILD_DATE__: JSON.stringify(new Date().toISOString().slice(0, 7) + '-02') },
  build: { target: 'es2023', cssTarget: ['chrome123', 'firefox120', 'safari17.5'] },
  test: { environment: 'jsdom' },
})
