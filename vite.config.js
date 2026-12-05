import { defineConfig } from 'vite';
import { execSync } from 'node:child_process';

// Versión mostrada en el pie de página.
// Prioridad: variable APP_VERSION (la entrega el CI/CD o el Dockerfile) > git describe > "dev".
function resolveVersion() {
  if (process.env.APP_VERSION) return process.env.APP_VERSION;
  try {
    return execSync('git describe --tags --always --dirty', { stdio: ['ignore', 'pipe', 'ignore'] })
      .toString()
      .trim();
  } catch {
    return 'dev';
  }
}

export default defineConfig({
  define: {
    __APP_VERSION__: JSON.stringify(resolveVersion()),
  },
  test: {
    environment: 'node',
    globals: false,
  },
});
