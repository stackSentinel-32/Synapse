import { siteOutput } from './scripts/site-output.ts'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  plugins: [react(), siteOutput()],
  test: { environment: 'jsdom' },
})
