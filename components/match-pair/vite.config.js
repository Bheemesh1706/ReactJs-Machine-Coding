import { defineConfig } from "vite"
import { baseViteConfig } from "../../vite.config.js"

// Extend the shared base config
export default defineConfig({
  ...baseViteConfig,
  // Add component-specific overrides here if needed
})
