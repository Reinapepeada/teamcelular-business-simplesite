import { test, expect, type Page } from '@playwright/test';

// La API de la tienda corre en otro origen durante las pruebas; la cookie real
// HttpOnly la cubre el backend. Acá se prueba el recorrido de la persona.
const cors = { 'access-control-allow-origin': '*', 'access-control-allow-headers': 'Content-Type', 'access-control-allow-methods': 'GET, POST, PATCH, OPTIONS' };

async function api(page: Page, handlers: Record<string, (body: unknown) => { status?: number; json?: unknown }>) {
    const calls: { path: string; method: string; body: unknown }[] = [];
    await page.context().route('**/store/**', async route => {
        const request = route.request();
        const url = new URL(request.url());
        if (request.method() === 'OPTIONS') return route.fulfill({ status: 204, headers: cors });
        const handler = handlers[`${request.method()} ${url.pathname}`];
        if (!handler) return route.continue();
        const body = request.postData() ? JSON.parse(request.postData()!) : null;
        calls.push({ path: url.pathname, method: request.method(), body });
        const { status = 200, json = {} } = handler(body);
        return status === 204 ? route.fulfill({ status, headers: cors }) : route.fulfill({ status, headers: cors, json });
    });
    return calls;
}

const sinSesion = () => ({ status: 401, json: { error: { code: 'NOT_AUTHENTICATED' } } });

test('producto sin stock ofrece avisar por mail en vez de un botón muerto', async ({ page }) => {
    const calls = await api(page, {
        'GET /store/account/me': sinSesion,
        'POST /store/products/funda-agotada/stock-alerts': () => ({ status: 201, json: { subscribed: true } }),
    });
    await page.goto('/tienda/funda-agotada');
    await expect(page.getByText('Avisame cuando haya stock')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Agregar al carrito', exact: true })).toHaveCount(0);
    await page.getByRole('button', { name: 'Avisarme' }).click();
    await expect(page.getByText('Poné tu mail.')).toBeVisible();
    await page.getByLabel('Tu mail').fill('ana@example.test');
    await page.getByRole('button', { name: 'Avisarme' }).click();
    await expect(page.getByRole('status').filter({ hasText: 'Te escribimos a ana@example.test' })).toBeVisible();
    expect(calls.find(c => c.method === 'POST')?.body).toEqual({ email: 'ana@example.test' });
});

test('producto con stock no muestra el aviso', async ({ page }) => {
    await api(page, { 'GET /store/account/me': sinSesion });
    await page.goto('/tienda/funda-prueba');
    await expect(page.getByRole('button', { name: 'Agregar al carrito' }).first()).toBeVisible();
    await expect(page.getByText('Avisame cuando haya stock')).toHaveCount(0);
});

test('crear cuenta con código, ver pedidos y salir', async ({ page }) => {
    let logged = false;
    const account = { email: 'ana@example.test', name: null, phone: null };
    const calls = await api(page, {
        'GET /store/account/me': () => (logged ? { json: account } : sinSesion()),
        'POST /store/account/code': () => ({ status: 202, json: { sent: true } }),
        'POST /store/account/verify': body => ((body as { code: string }).code === '123456'
            ? (logged = true, { json: account })
            : { status: 400, json: { error: { code: 'INVALID_CODE', details: { field: 'code' } } } }),
        'GET /store/account/orders': () => ({ json: [{ commerce_key: 'TC-1', created_at: '2026-11-20T15:00:00Z', status: 'paid', fulfillment_status: 'ready', total_amount: 15000, currency: 'ARS', delivery_mode: 'pickup', items: ['Funda de prueba'] }] }),
        'PATCH /store/account/me': body => ({ json: { ...account, ...(body as object) } }),
        'POST /store/account/logout': () => ({ status: 204 }),
    });
    await page.goto('/cuenta');
    await page.getByLabel('Tu mail').fill('ana@example.test');
    await page.getByRole('button', { name: 'Mandarme el código' }).click();
    const code = page.getByLabel('Código de 6 números');
    await expect(code).toBeFocused();
    await code.fill('111111');
    await page.getByRole('button', { name: 'Entrar' }).click();
    await expect(page.getByText(/vencido o ya usado/)).toBeVisible();
    await code.fill('123456');
    await page.getByRole('button', { name: 'Entrar' }).click();
    await expect(page.getByRole('heading', { name: 'Mis pedidos' })).toBeVisible();
    await expect(page.getByRole('link', { name: /Funda de prueba/ })).toHaveAttribute('href', '/checkout/exito?external_reference=TC-1');
    await expect(page.getByText('Listo para retirar', { exact: false })).toBeVisible();
    await page.getByLabel('Nombre y apellido').fill('Ana Prueba');
    await page.getByRole('button', { name: 'Guardar' }).click();
    await expect(page.getByText('Guardado.', { exact: false })).toBeVisible();
    expect(calls.find(c => c.method === 'PATCH')?.body).toEqual({ name: 'Ana Prueba', phone: '' });
    await page.getByRole('button', { name: 'Cerrar sesión' }).click();
    await expect(page.getByRole('button', { name: 'Mandarme el código' })).toBeVisible();
});

test('la cuenta no se indexa', async ({ request }) => {
    const res = await request.get('/cuenta');
    expect(res.headers()['x-robots-tag']).toBe('noindex, nofollow');
    expect(await res.text()).toContain('noindex');
});
