// Evita que SSR/build de las pruebas consulte servicios reales por un fallback.
const original = globalThis.fetch;
globalThis.fetch = (input, options) => {
    const url = new URL(typeof input === 'string' || input instanceof URL ? input : input.url);
    // Respuesta sintética local: nunca consulta Places ni usa credenciales reales.
    if (url.origin === 'https://places.googleapis.com' && url.pathname === '/v1/places/fixture-recoleta') {
        return Promise.resolve(Response.json({ rating: 4.5, userRatingCount: 12, reviews: [
            { rating: 1, originalText: { text: 'Reseña negativa ficticia.' }, authorAttribution: { displayName: 'Cliente ficticio negativo' }, googleMapsUri: 'https://www.google.com/maps/reviews/fixture-negative' },
            { rating: 4, originalText: { text: 'Reseña de cuatro estrellas ficticia.' }, authorAttribution: { displayName: 'Cliente ficticio cuatro' }, googleMapsUri: 'https://www.google.com/maps/reviews/fixture-four' },
            { rating: 5, originalText: { text: 'Reseña ficticia para probar la lectura completa sin conexiones externas. '.repeat(8) }, authorAttribution: { displayName: 'Cliente ficticio A', uri: 'https://www.google.com/maps/contrib/fixture-a' }, googleMapsUri: 'https://www.google.com/maps/reviews/fixture-a' },
            { rating: 5, originalText: { text: 'Segunda reseña ficticia.' }, authorAttribution: { displayName: 'Cliente ficticio B' }, googleMapsUri: 'https://www.google.com/maps/reviews/fixture-b' },
            { rating: 5, originalText: { text: 'Tercera reseña ficticia.' }, authorAttribution: { displayName: 'Cliente ficticio C' }, googleMapsUri: 'https://www.google.com/maps/reviews/fixture-c' },
            { rating: 5, originalText: { text: 'Cuarta reseña ficticia.' }, authorAttribution: { displayName: 'Cliente ficticio D' }, googleMapsUri: 'https://www.google.com/maps/reviews/fixture-d' },
        ] }));
    }
    if (!['127.0.0.1', 'localhost', '::1'].includes(url.hostname)) {
        throw new Error('Las pruebas de comercio solo permiten fetch a loopback');
    }
    return original(input, options);
};

// TEMPORAL: mide el heap del dev server en CI para dimensionar el margen. Se quita antes de integrar.
// Va por stderr porque Playwright descarta el stdout del webServer.
const { getHeapStatistics } = await import('node:v8');
let peakHeap = 2 ** 30;
setInterval(() => {
    const { used_heap_size: used, heap_size_limit: limit } = getHeapStatistics();
    if (used < peakHeap * 1.05) return;
    peakHeap = used;
    console.error(`[heap] pid ${process.pid} ${Math.round(used / 2 ** 20)} MB de ${Math.round(limit / 2 ** 20)} MB`);
}, 10_000).unref();
