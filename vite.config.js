import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"

// Shared base configuration for all components
// This can be imported and extended by individual component configs
export const baseViteConfig = {
  plugins: [
    react({
      jsxRuntime: "automatic"
    })
  ]
}

// Default export for root-level usage (if needed)
export default defineConfig(baseViteConfig)
