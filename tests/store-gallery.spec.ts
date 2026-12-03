import { expect, test } from '@playwright/test';

test('la galería muestra las fotos originales antes de la hidratación y al cambiar de tamaño', async ({ page }) => {
    const galeria = page.getByRole('region', { name: /^Fotos de / });
    const primera = galeria.locator('img').first();
    const miniaturas = page.getByRole('button', { name: /^Ver foto \d+$/ }).locator('img');
    const foto = '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120"><rect width="120" height="120"/></svg>';
    const intentosOptimizados: string[] = [];
    await page.route('**/_next/image?**', route => {
        const url = new URL(route.request().url()).searchParams.get('url');
        if (url?.includes('/store/products/funda-galeria/')) intentosOptimizados.push(url);
        return route.fulfill({ status: 402, body: '' });
    });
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
        await expect(primera).toHaveJSProperty('naturalWidth', 120);
        await expect(primera).toHaveAttribute('src', 'https://teamcelular.com/store/products/funda-galeria/images/0/version');
    } finally {
        iniciar();
    }

    await page.setViewportSize({ width: 1024, height: 820 });
    await page.getByRole('button', { name: 'Foto siguiente' }).click();
    await expect(galeria.locator('img').nth(1)).toHaveJSProperty('naturalWidth', 120);
    await expect(miniaturas.first()).toHaveJSProperty('naturalWidth', 120);
    await expect(miniaturas.nth(1)).toHaveJSProperty('naturalWidth', 120);
    expect(intentosOptimizados).toEqual([]);
});
