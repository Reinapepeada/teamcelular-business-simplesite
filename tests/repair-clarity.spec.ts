import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
    await page.route('**/*', route =>
        ['127.0.0.1', 'localhost'].includes(new URL(route.request().url()).hostname)
            ? route.continue() : route.abort());
});

for (const width of [320, 390, 1280]) {
    test(`Inicio: lectura breve, preguntas respondidas a la vista y oferta accesible a ${width}px`, async ({ page }) => {
        await page.setViewportSize({ width, height: 900 });
        await page.goto('/');
        await page.screenshot({ path: test.info().outputPath(`inicio-${width}.png`) });
        await expect(page.locator('h1')).toHaveCount(1);
        await expect(page.getByRole('navigation', { name: 'Reparaciones por marca' }).getByRole('link')).toHaveCount(5);
        expect((await page.locator('#repairs-title').boundingBox())!.y).toBeLessThan(1600);
        await expect(page.locator('#precios')).toContainText('La revisión técnica es arancelada y cuesta ARS 25.000');
        // Cada pregunta se responde a la vista en su bloque, sin acordeón, y coincide con el FAQPage.
        await expect(page.locator('details[data-faq-index]')).toHaveCount(0);
        const answer = page.locator('[data-faq-index="1"] dd');
        await expect(answer).toBeVisible();
        const schema = await page.locator('script[type="application/ld+json"]').allTextContents();
        const data = schema.map(value => JSON.parse(value)).find(value => value['@type'] === 'FAQPage');
        expect(data.mainEntity).toHaveLength(await page.locator('[data-faq-index]').count());
        expect(data.mainEntity[0].acceptedAnswer.text).toBe(await answer.textContent());
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    });

    test(`Pantalla: precio antes de ilustración y comparación desplegable a ${width}px`, async ({ page }) => {
        await page.setViewportSize({ width, height: 900 });
        await page.goto('/reparaciones/cambio-pantalla-caba');
        await expect(page.locator('main dl').first()).toContainText('153.000');
        const prices = await page.locator('main dl').first().boundingBox();
        const image = await page.locator('main figure img').first().boundingBox();
        if (width < 1024) expect(prices!.y + prices!.height).toBeLessThan(image!.y);
        const comparison = page.getByText('Qué comparar al cambiar la pantalla', { exact: true });
        await comparison.click();
        await expect(page.getByText('Módulo completo.', { exact: true })).toBeVisible();
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
        await page.screenshot({ path: test.info().outputPath(`pantalla-${width}.png`), fullPage: true });
    });

    test(`Samsung: detalle disponible sin desbordar a ${width}px`, async ({ page }) => {
        await page.setViewportSize({ width, height: 900 });
        await page.goto('/guias/reparacion-samsung-buenos-aires');
        await expect(page.locator('h1')).toHaveCount(1);
        const process = page.locator('summary').filter({ hasText: 'Servicio técnico de Samsung: del diagnóstico' });
        await process.click();
        await expect(page.getByRole('heading', { name: 'Buscamos la falla de origen' })).toBeVisible();
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
        await page.screenshot({ path: test.info().outputPath(`samsung-${width}.png`), fullPage: true });
    });
}

for (const [slug, phone, cid] of [['recoleta', '+541151034595', '13011481358744929522'], ['belgrano', '+541131739099', '15909603957918930500']]) {
    test(`Sucursal ${slug}: teléfono propio y acceso directo a Maps`, async ({ page }) => {
        await page.goto(`/sucursales/caba/${slug}`);
        await expect(page.locator('header').getByRole('link', { name: /Llamar/ })).toHaveAttribute('href', `tel:${phone}`);
        await expect(page.getByRole('link', { name: 'Cómo llegar en Maps' })).toHaveAttribute('href', `https://maps.google.com/?cid=${cid}`);
        expect(await page.locator('main details').count()).toBeGreaterThan(0);
    });
}

test('Sucursal: con el local cerrado invita a escribir igual', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 900 });
    // Lunes 28/12/2026 en Buenos Aires: 12:00 abierto, 21:00 cerrado.
    for (const [now, text] of [['2026-12-28T15:00:00Z', 'Respondemos por WhatsApp en hasta 2 horas hábiles.'], ['2026-12-29T00:00:00Z', 'Escribinos igual aunque esté cerrado']]) {
        await page.clock.setFixedTime(new Date(now));
        await page.goto('/sucursales/caba/belgrano');
        const notice = page.locator('header [data-nosnippet]');
        await expect(notice).toContainText(text);
        expect((await notice.boundingBox())!.height).toBe(48);
        await page.screenshot({ path: test.info().outputPath(`aviso-${now.slice(8, 10)}.png`) });
    }
});

test('La información de presupuesto y las FAQ funcionan sin JavaScript', async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    await page.route('**/*', route => ['127.0.0.1', 'localhost'].includes(new URL(route.request().url()).hostname) ? route.continue() : route.abort());
    await page.goto('http://127.0.0.1:3100/');
    await expect(page.locator('a[href="/presupuesto-reparacion#solicitar-presupuesto"]').first()).toBeVisible();
    // El desplegable de comparación vive en la página de pantalla, no en la home.
    await page.goto('http://127.0.0.1:3100/reparaciones/cambio-pantalla-caba');
    const summary = page.getByText('Qué comparar al cambiar la pantalla', { exact: true });
    await summary.click();
    await expect(page.getByText('Módulo completo.', { exact: true })).toBeVisible();
    await context.close();
});

for (const width of [320, 390, 1280]) {
    test(`Sucursales: cobertura rastreable sin JavaScript a ${width}px`, async ({ browser }) => {
        const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width, height: 900 } });
        const page = await context.newPage();
        await page.route('**/*', route => ['127.0.0.1', 'localhost'].includes(new URL(route.request().url()).hostname) ? route.continue() : route.abort());
        await page.goto('http://127.0.0.1:3100/sucursales');
        const coverage = page.getByRole('navigation', { name: 'Cómo llegar desde otros barrios' });
        await expect(coverage).toBeVisible();
        await expect(coverage.getByRole('link')).toHaveCount(2);
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
        for (const [label, path] of [['Desde Palermo', '/zonas/palermo'], ['Desde Balvanera / Once', '/zonas/balvanera']]) {
            await expect(coverage.getByRole('link', { name: label, exact: true })).toHaveAttribute('href', path);
            const response = await page.request.get(path);
            expect(response.status()).toBe(200);
        }
        await page.screenshot({ path: test.info().outputPath(`cobertura-${width}.png`), fullPage: true });
        await context.close();
    });
}

test('Inicio carga las fuentes locales, el video del taller y los mapas al acercarse', async ({ page }) => {
    await page.goto('/');
    const title = page.getByRole('heading', { level: 1 });
    await page.evaluate(() => document.fonts.ready);
    await expect(title).toHaveCSS('font-family', /Big Shoulders/);
    await expect(page.locator('body')).toHaveCSS('font-family', /Hanken Grotesk/);
    expect(await page.evaluate(() => [...document.fonts]
        .some(font => font.family.includes('Big Shoulders') && font.status === 'loaded'))).toBe(true);
    const video = page.locator('#process-caption').locator('..').locator('video');
    // Arranca con el recorte en bucle y sin barra; al tocarlo pasa al video completo con controles.
    await expect(video.locator('source')).toHaveAttribute('src', '/videos/guias/fpc/resoldadura-conector-fpc-loop.mp4');
    await expect(video).not.toHaveAttribute('controls', /.*/);
    await page.getByRole('button', { name: 'Ver el video completo' }).click();
    await expect(video.locator('source')).toHaveAttribute('src', '/videos/guias/fpc/resoldadura-conector-fpc.mp4');
    await expect(video).toHaveAttribute('controls', '');
    await expect(page.locator('iframe[title^="Mapa de"]')).toHaveCount(0);
    await page.locator('#sucursales').scrollIntoViewIfNeeded();
    await expect(page.locator('iframe[title="Mapa de Recoleta"]')).toBeVisible();
    await expect(page.locator('iframe[title="Mapa de Belgrano"]')).toBeVisible();
});

test('El botón primario conserva contraste de 7:1 en reposo y hover', async ({ page }) => {
    await page.goto('/sucursales');
    const button = page.locator('main .tc-btn-primary').first();
    for (const state of ['normal', 'hover']) {
        if (state === 'hover') {
            await button.hover();
            await button.evaluate(async element => {
                await Promise.all(element.getAnimations().map(animation => animation.finished));
            });
        }
        await expect.poll(async () => button.evaluate(element => {
            const style = getComputedStyle(element);
            const luminance = (color: string) => {
                const rgb = color.match(/[\d.]+/g)!.slice(0, 3).map(value => Number(value) / 255);
                return rgb.map(value => value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4)
                    .reduce((total, value, index) => total + value * [0.2126, 0.7152, 0.0722][index], 0);
            };
            const fg = luminance(style.color);
            const bg = luminance(style.backgroundColor);
            return (Math.max(fg, bg) + 0.05) / (Math.min(fg, bg) + 0.05);
        })).toBeGreaterThanOrEqual(7);
    }
});
