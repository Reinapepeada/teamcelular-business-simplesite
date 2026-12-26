import { defineConfig } from '@playwright/test';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

// `next dev` se reinicia solo al usar el 80 % de su heap (por defecto, la mitad de la RAM) y corta el
// test en curso. En CI (16 GB) la suite llega a unos 6,6 GB: justo el umbral por defecto (6,5). Con el 75 %
// de la RAM el umbral sube a 9,7 GB.
// shortcut: da margen, no baja el consumo; si vuelve "approaching the used memory threshold", correr los tests contra el build de producción.
const devServerHeapMb = Math.floor((os.totalmem() / 2 ** 20) * 0.75);

export default defineConfig({
    testDir: './tests',
    fullyParallel: false,
    workers: 1,
    timeout: 45_000,
    expect: { timeout: 15_000 },
    use: {
        baseURL: 'http://127.0.0.1:3100',
        headless: true,
        launchOptions: { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE },
        screenshot: 'only-on-failure',
        trace: 'retain-on-failure',
    },
    webServer: [
        { command: 'node tests/fixtures/commerce-api.mjs', url: 'http://127.0.0.1:3101/health', reuseExistingServer: false },
        {
            // El recorrido completo agotaba next dev y reiniciaba el servidor
            // entre las lecturas de HTML y sus chunks. Usar el build aislado.
            command: 'npm run build && npm run start -- --hostname 127.0.0.1 --port 3100',
            url: 'http://127.0.0.1:3100/checkout/exito', timeout: 240_000, reuseExistingServer: false,
            env: {
                NODE_ENV: 'production',
                COMMERCE_PREFLIGHT_ALLOW_LOOPBACK: '1',
                NEXT_PUBLIC_BASE_URL: 'http://127.0.0.1:3100',
                NEXT_PUBLIC_STORE_API_URL: 'http://127.0.0.1:3101',
                NEXT_PUBLIC_API_URL: 'http://127.0.0.1:3101',
                GOOGLE_PLACES_API_KEY: 'fixture-not-a-real-key',
                GOOGLE_PLACE_ID: 'fixture-recoleta',
                NEXT_TELEMETRY_DISABLED: '1',
                NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN: 'fixture-project-token',
                NEXT_PUBLIC_POSTHOG_HOST: 'https://us.i.posthog.com',
                NEXT_ANALYTICS_TEST_ORIGIN: '1',
                NODE_OPTIONS: `--max-old-space-size=${devServerHeapMb} --import ${pathToFileURL(path.resolve('tests/fixtures/local-network-only.mjs')).href}`,
            },
        },
    ],
});
