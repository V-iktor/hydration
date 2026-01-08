import { defineConfig, globalIgnores } from "eslint/config"
import nextVitals from "eslint-config-next/core-web-vitals"
import nextTs from "eslint-config-next/typescript"
import eslintPluginBetterTailwindcss from "eslint-plugin-better-tailwindcss"

const eslintConfig = defineConfig([
  {
    // enable all recommended rules
    extends: [eslintPluginBetterTailwindcss.configs.recommended],

    rules: {
      "better-tailwindcss/enforce-consistent-line-wrapping": "error"
    },

    settings: {
      "better-tailwindcss": {
        entryPoint: "app/global.css",
      },
    },
  },
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
])

export default eslintConfig
