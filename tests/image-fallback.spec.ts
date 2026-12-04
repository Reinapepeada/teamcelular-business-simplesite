import { expect, test, type Page } from '@playwright/test';

const logoDe = (page: Page) => page.getByRole('img', { name: 'Team Celular' }).first();
const anchoReal = (page: Page) => logoDe(page).evaluate((img: HTMLImageElement) => img.naturalWidth);

test('con el optimizador disponible la imagen sale de /_next/image', async ({ page }) => {
    await page.goto('/');
    await expect.poll(() => anchoReal(page)).toBeGreaterThan(0);
    expect(await logoDe(page).evaluate((img: HTMLImageElement) => img.currentSrc)).toContain('/_next/image?');
});

test('si el optimizador responde 402, la imagen pide el archivo original', async ({ page }) => {
    await page.route('**/_next/image?**', route => route.fulfill({ status: 402, body: '' }));
    await page.goto('/');
    await expect.poll(() => anchoReal(page)).toBeGreaterThan(0);
    await expect(logoDe(page)).toHaveAttribute('src', '/images/brand/imagotipo-dark.png');
    await expect(logoDe(page)).not.toHaveAttribute('srcset');
});
