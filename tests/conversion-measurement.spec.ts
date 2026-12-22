import { test, expect } from '@playwright/test';
import type { CaptureResult } from 'posthog-js';

const origin = 'https://teamcelular.com';
const cors = { 'access-control-allow-origin': '*', 'access-control-allow-headers': 'Content-Type', 'access-control-allow-methods': 'GET, OPTIONS' };

test.beforeEach(async ({ page, context }) => {
    // Sólo este contexto descartable accede a los servicios ficticios de loopback.
    await context.grantPermissions(['local-network-access'], { origin });
    await page.addInitScript(() => {
        // El cliente dev espera HMR antes de hidratar. También ese canal usa el servidor ficticio.
        const Socket = window.WebSocket;
        window.WebSocket = class extends Socket {
            constructor(url: string | URL, protocols?: string | string[]) {
                const target = String(url).replace(/^wss:\/\/teamcelular\.com\/_next\/hmr/, 'ws://127.0.0.1:3100/_next/hmr');
                super(target, protocols);
            }
        };
    });
});

test.afterEach(async ({ page, context }) => {
    await page.goto('about:blank');
    await context.unrouteAll({ behavior: 'ignoreErrors' });
});

test('consulta mide apertura sin enviar respuestas ni destino de WhatsApp', async ({ page }) => {
    const posthogScripts: string[] = [];
    const posthogEvents: CaptureResult[] = [];
    await page.exposeFunction('fixtureCapturePostHog', (event: CaptureResult) => posthogEvents.push(event));
    await page.addInitScript(() => {
        const events: unknown[] = [];
        Object.assign(window, { fixtureEvents: events });
        Object.defineProperty(window, 'gtag', { configurable: true,
            get: () => (_command: string, name: string, props: unknown) => events.push({ name, props }), set: () => undefined });
    });
    await page.context().route('**/*', async route => {
        const url = new URL(route.request().url());
        if (url.hostname.endsWith('.posthog.com') && route.request().resourceType() === 'script') posthogScripts.push(url.pathname);
        if (url.origin === origin) {
            if (url.pathname.startsWith('/api/')) return route.fulfill({ json: { ok: true } });
            const response = await route.fetch({ url: `http://127.0.0.1:3100${url.pathname}${url.search}`,
                headers: { ...route.request().headers(), origin: 'http://127.0.0.1:3100', referer: 'http://127.0.0.1:3100/', 'sec-fetch-site': 'same-origin' } });
            return route.fulfill({ response });
        }
        if (['127.0.0.1', 'localhost'].includes(url.hostname)) return route.continue();
        return route.abort();
    });
    await page.goto(`${origin}/presupuesto-reparacion?utm_source=google&utm_medium=organic&email=private@example.test`);
    await expect.poll(() => page.evaluate(() => (window as unknown as { fixtureEvents: Array<{ name: string }> }).fixtureEvents.map(event => event.name))).toContain('budget_wizard_view');
    const events = await page.evaluate(() => (window as unknown as { fixtureEvents: unknown[] }).fixtureEvents);
    expect(JSON.stringify(events)).not.toMatch(/private@example|wa\.me|destination|customer_email/);
    expect(JSON.stringify(events)).toContain('organic_search');
    await expect.poll(() => posthogScripts.some(path => /\/web-vitals-with-attribution\.js$/.test(path))).toBe(true);
    await expect.poll(() => posthogScripts.some(path => /\/exception-autocapture\.js$/.test(path))).toBe(true);
    expect(posthogScripts.every(path => /\/(?:web-vitals(?:-with-attribution)?|exception-autocapture)\.js$/.test(path))).toBe(true);
    await page.evaluate(() => {
        // Sólo esta prueba sin red externa: permitir que el SDK mida el navegador automatizado.
        window.posthog!.set_config({ opt_out_useragent_filter: true });
        window.posthog!.on('eventCaptured', (event: CaptureResult) => {
            void (window as unknown as { fixtureCapturePostHog: (event: CaptureResult) => Promise<void> }).fixtureCapturePostHog(event);
        });
        // Reponer la vista inicial que el filtro de automatización descartó al arrancar.
        window.posthog!.capture('$pageview');
    });
    await page.getByRole('link', { name: 'Guías', exact: true }).first().click();
    await expect(page).toHaveURL(/\/guias$/);
    await expect.poll(() => posthogEvents.some(event => event.event === '$autocapture')).toBe(true);
    await expect.poll(() => posthogEvents.some(event => event.event === '$pageview'
        && event.properties.$prev_pageview_pathname === '/presupuesto-reparacion'
        && typeof event.properties.$prev_pageview_duration === 'number')).toBe(true);
    // Mantener vivo el contexto para observar el payload del SDK durante pagehide.
    await page.evaluate(() => window.dispatchEvent(new PageTransitionEvent('pagehide', { persisted: false })));
    await expect.poll(() => posthogEvents.some(event => event.event === '$pageleave')).toBe(true);
    expect(posthogEvents.some(event => typeof event.properties.$raw_user_agent === 'string')).toBe(true);
    expect(JSON.stringify(posthogEvents)).not.toMatch(/private@example|wa\.me|\$elements|\$el_text|destination/);
});

test('compra exige API confirmada y no se duplica al recargar', async ({ page }) => {
    let paid = false;
    let mutations = 0;
    const optIns: Array<Record<string, unknown>> = [];
    await page.exposeFunction('fixtureReviewOptIn', (payload: Record<string, unknown>) => optIns.push(payload));
    await page.addInitScript(() => {
        const events: unknown[] = [];
        Object.assign(window, { fixtureEvents: events });
        Object.defineProperty(window, 'gtag', { configurable: true,
            get: () => (_command: string, name: string, props: unknown) => events.push({ name, props }), set: () => undefined });
        if (!localStorage.getItem('fixture-seeded')) {
            localStorage.setItem('fixture-seeded', 'true');
            localStorage.setItem('tc.pedido', JSON.stringify({ clave: 'TC-PRUEBA', token: 'private-token', total: 120, moneda: 'ARS', huella: 'fixture' }));
            localStorage.setItem('tc.analytics.order.TC-PRUEBA', JSON.stringify({ saved_at: Date.now(), shipping: 20, items: [{ item_id: 'product-5', price: 50, quantity: 2 }] }));
            localStorage.setItem('tc:resenas-google', JSON.stringify({ clave: 'TC-PRUEBA', email: 'comercio@example.test', envio: true }));
        }
    });
    await page.context().route('**/*', async route => {
        const request = route.request();
        const url = new URL(request.url());
        if (url.origin === 'https://apis.google.com' && url.pathname === '/js/platform.js') {
            return route.fulfill({ contentType: 'application/javascript', body: `
                window.gapi = { load(_, callback) { callback(); },
                    surveyoptin: { render(config) { void window.fixtureReviewOptIn(config); } } };
                window.renderOptIn?.();
            ` });
        }
        if (url.pathname.startsWith('/store/orders/by-key/')) return route.fulfill({ headers: cors, json: {
            commerce_key: 'TC-PRUEBA', status: paid ? 'paid' : 'pending_payment', paid,
            payment_result: paid ? 'approved' : 'pending', total_amount: 120, currency: 'ARS',
            fulfillment_status: 'pending', tracking_ref: null, can_retry: false,
        } });
        if (['POST', 'PUT', 'PATCH', 'DELETE'].includes(request.method()) && url.pathname.startsWith('/store/')) {
            mutations++;
            return route.abort();
        }
        if (request.method() === 'OPTIONS') return route.fulfill({ status: 204, headers: cors });
        if (url.origin === origin) {
            const response = await route.fetch({ url: `http://127.0.0.1:3100${url.pathname}${url.search}`,
                headers: { ...request.headers(), origin: 'http://127.0.0.1:3100', referer: 'http://127.0.0.1:3100/', 'sec-fetch-site': 'same-origin' } });
            return route.fulfill({ response });
        }
        if (['127.0.0.1', 'localhost'].includes(url.hostname)) return route.continue();
        return route.abort();
    });
    const purchases = () => page.evaluate(() => (window as unknown as { fixtureEvents: Array<{ name: string; props: Record<string, unknown> }> }).fixtureEvents.filter(event => event.name === 'purchase'));
    await page.goto(`${origin}/checkout/exito?status=approved&token=private-token`);
    await expect(page.getByRole('heading', { name: 'Tu pago sigue pendiente' })).toBeVisible();
    expect(await purchases()).toHaveLength(0);
    expect(optIns).toHaveLength(0);
    paid = true;
    await page.getByRole('button', { name: 'Actualizar estado' }).click();
    await expect(page.getByRole('heading', { name: '¡Listo! Tu pago entró' })).toBeVisible();
    await expect.poll(purchases).toHaveLength(1);
    const events = await purchases();
    expect(events[0].props).toMatchObject({ value: 100, shipping: 20, order_total: 120, currency: 'ARS' });
    expect(events[0].props.transaction_id).toMatch(/^tc_[a-f0-9]{64}$/);
    expect(JSON.stringify(events)).not.toMatch(/private-token|TC-PRUEBA/);
    await expect.poll(() => optIns.length).toBe(1);
    expect(optIns[0]).toMatchObject({ order_id: expect.stringMatching(/^[a-f0-9]{64}$/), email: 'comercio@example.test', delivery_country: 'AR' });
    expect(JSON.stringify(optIns)).not.toMatch(/private-token|TC-PRUEBA/);
    expect(new URL(page.url()).searchParams.get('external_reference')).toBe('TC-PRUEBA');
    await page.reload();
    await expect(page.getByRole('heading', { name: '¡Listo! Tu pago entró' })).toBeVisible();
    expect(await purchases()).toHaveLength(0);
    await expect.poll(() => optIns.length).toBe(2);
    expect(optIns[1].order_id).toBe(optIns[0].order_id);
    expect(mutations).toBe(0);
});

test('el panel retirado devuelve 404 y el retorno de pago sólo abre GA4 para la compra confirmada', async ({ page }) => {
    const trackers: string[] = [];
    let paid = false;
    await page.addInitScript((fixtureOrigin) => {
        if (location.origin !== fixtureOrigin || localStorage.getItem('tc.fixture-retired-admin')) return;
        localStorage.setItem('tc.fixture-retired-admin', 'preservado');
        localStorage.setItem('admin_auth_session', 'sesion-ficticia');
    }, origin);
    await page.context().route('**/*', async route => {
        const request = route.request();
        const url = new URL(request.url());
        if (url.hostname === 'www.googletagmanager.com' || url.hostname === 'www.clarity.ms') {
            trackers.push(url.hostname);
            return route.fulfill({ contentType: 'application/javascript', body: '' });
        }
        if (url.pathname.startsWith('/store/orders/by-key/')) return route.fulfill({ headers: cors, json: {
            commerce_key: 'TC-PRUEBA', status: paid ? 'paid' : 'pending_payment', paid,
            payment_result: paid ? 'approved' : 'pending',
            total_amount: 120, currency: 'ARS', fulfillment_status: 'pending', tracking_ref: null, can_retry: false,
        } });
        if (request.method() === 'OPTIONS') return route.fulfill({ status: 204, headers: cors });
        if (url.origin === origin) {
            const response = await route.fetch({ url: `http://127.0.0.1:3100${url.pathname}${url.search}`,
                headers: { ...request.headers(), origin: 'http://127.0.0.1:3100', referer: 'http://127.0.0.1:3100/', 'sec-fetch-site': 'same-origin' } });
            return route.fulfill({ response });
        }
        if (['127.0.0.1', 'localhost'].includes(url.hostname)) return route.continue();
        return route.abort();
    });

    for (const path of ['/admin', '/admin/login']) {
        const retired = await page.goto(`${origin}${path}`);
        expect(retired?.status()).toBe(404);
    }
    expect(await page.evaluate(() => [localStorage.getItem('admin_auth_session'), localStorage.getItem('tc.fixture-retired-admin')]))
        .toEqual([null, 'preservado']);
    expect(await page.evaluate(() => [typeof window.gtag, typeof window.clarity])).toEqual(['undefined', 'undefined']);

    const response = await page.goto(`${origin}/checkout/exito?external_reference=TC-PRUEBA`);
    await expect(page.getByRole('heading', { name: 'Tu pago sigue pendiente' })).toBeVisible();
    expect(await response?.headerValue('referrer-policy')).toBe('no-referrer');
    expect(await page.evaluate(() => [typeof window.gtag, typeof window.clarity])).toEqual(['undefined', 'undefined']);
    expect(trackers).toEqual([]);

    paid = true;
    await page.getByRole('button', { name: 'Actualizar estado' }).click();
    await expect(page.getByRole('heading', { name: '¡Listo! Tu pago entró' })).toBeVisible();
    await expect.poll(() => trackers).toEqual(['www.googletagmanager.com']);
    expect(await page.evaluate(() => typeof window.clarity)).toBe('undefined');
    const queue = await page.evaluate(() => (window as unknown as { dataLayer: IArguments[] }).dataLayer.map(entry => Array.from(entry)));
    expect(queue.map(entry => entry.slice(0, 2))).toEqual([['js', expect.anything()], ['config', 'G-1S64KMRF99'], ['event', 'purchase']]);
    expect(queue[1][2]).toMatchObject({ send_page_view: false, page_location: `${origin}/checkout/exito` });
    expect(queue[2][2]).toMatchObject({ order_total: 120, currency: 'ARS', page_location: `${origin}/checkout/exito` });
    expect(JSON.stringify(queue)).not.toContain('TC-PRUEBA');
    trackers.length = 0;

    await page.evaluate(() => {
        document.documentElement.dataset.testCheckoutDocument = 'true';
        localStorage.setItem('admin_auth_session', 'sesion-ficticia');
    });
    await page.getByRole('link', { name: 'Seguir comprando' }).click();
    await expect(page).toHaveURL(`${origin}/tienda`);
    await expect.poll(() => [...new Set(trackers)].sort()).toEqual(['www.clarity.ms', 'www.googletagmanager.com']);
    expect(await page.evaluate(() => document.documentElement.dataset.testCheckoutDocument)).toBeUndefined();
    expect(await page.evaluate(() => localStorage.getItem('admin_auth_session'))).toBeNull();
});
