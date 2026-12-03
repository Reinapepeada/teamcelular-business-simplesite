import { expect, test } from '@playwright/test';

test('la galería recupera las fotos si el optimizador falla antes de la hidratación', async ({ page }) => {
    const galeria = page.getByRole('region', { name: /^Fotos de / });
    const primera = galeria.locator('img').first();
    const miniaturas = page.getByRole('button', { name: /^Ver foto \d+$/ }).locator('img');
    const foto = '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120"><rect width="120" height="120"/></svg>';
    await page.route('**/_next/image?**', route => route.fulfill({ status: 402, body: '' }));
    await page.route('https://teamcelular.com/store/products/funda-galeria/images/**', route =>
        route.fulfill({ contentType: 'image/svg+xml', body: foto }));

    let iniciar!: () => void;
    const hidratacion = new Promise<void>(resolve => { iniciar = resolve; });
    await page.route(/\/_next\/static\/.*\.js(?:\?|$)/, async route => {
        await hidratacion;
        await route.continue();
    });
    try {
        await page.setViewportSize({ width: 390, height: 844 });
        await page.goto('/tienda/funda-galeria', { waitUntil: 'commit' });
        await expect.poll(() => primera.evaluate((img: HTMLImageElement) =>
            img.complete && img.currentSrc.includes('/_next/image') && img.naturalWidth === 0)).toBe(true);
    } finally {
        iniciar();
    }

    await expect(primera).toHaveJSProperty('naturalWidth', 120);
    await page.setViewportSize({ width: 1024, height: 820 });
    await page.getByRole('button', { name: 'Foto siguiente' }).click();
    await expect(galeria.locator('img').nth(1)).toHaveJSProperty('naturalWidth', 120);
    await expect(miniaturas.first()).toHaveJSProperty('naturalWidth', 120);
    await expect(miniaturas.nth(1)).toHaveJSProperty('naturalWidth', 120);
});
