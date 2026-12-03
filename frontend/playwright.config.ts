import { defineConfig, devices } from '@playwright/test'

// El recorrido va contra la aplicación ya arrancada (`make start`): necesita el
// frontend, el backend y la base de desarrollo, y deja en ella lo que crea.
export default defineConfig({
  testDir: './e2e',
  use: {
    baseURL: 'http://localhost:5173',
    trace: 'retain-on-failure',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
})
