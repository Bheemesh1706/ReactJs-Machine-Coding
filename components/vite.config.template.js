import { defineConfig } from "vite"
import { baseViteConfig } from "../../vite.config.js"

// Extend the shared base config
// Copy this file to your component directory as vite.config.js
export default defineConfig({
  ...baseViteConfig,
  // Add component-specific overrides here if needed
  // Examples:
  // server: { port: 3001 }
  // build: { outDir: 'dist' }
})
