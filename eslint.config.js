import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  // Se revisa la aplicación activa; dist y la copia histórica quedan fuera.
  globalIgnores(['dist', 'src180826']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Reglas base para TypeScript, hooks y recarga rápida de React.
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      globals: globals.browser,
    },
  },
])
