import { defineConfig } from "vite"
import { baseViteConfig } from "../../vite.config.js"

// Extend the shared base config
// You can override or add component-specific settings here if needed
export default defineConfig({
  ...baseViteConfig,
  // Add component-specific overrides here if needed
  // For example:
  // server: { port: 3001 }
})
