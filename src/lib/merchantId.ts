// Id de producto compartido por el feed de Merchant y la medición. Corre también
// en el navegador, donde no está node:crypto y crypto.subtle es asíncrono.
const primes = (count: number) => {
    const found: number[] = [];
    for (let n = 2; found.length < count; n++) if (found.every((p) => n % p)) found.push(n);
    return found;
};
// Las constantes de SHA-256: parte fraccionaria de las raíces de los primeros primos.
const bits = (value: number) => Math.floor((value % 1) * 2 ** 32) >>> 0;
const H = primes(8).map((p) => bits(Math.sqrt(p)));
const K = primes(64).map((p) => bits(Math.cbrt(p)));
const rotate = (value: number, by: number) => (value >>> by) | (value << (32 - by));

function sha256(text: string): string {
    const bytes = new TextEncoder().encode(text);
    const words = new Uint32Array(Math.ceil((bytes.length + 9) / 64) * 16);
    bytes.forEach((byte, i) => { words[i >> 2] |= byte << (24 - (i % 4) * 8); });
    words[bytes.length >> 2] |= 0x80 << (24 - (bytes.length % 4) * 8);
    words[words.length - 1] = bytes.length * 8;
    const hash = [...H];
    const w = new Uint32Array(64);
    for (let block = 0; block < words.length; block += 16) {
        for (let i = 0; i < 64; i++) {
            w[i] = i < 16 ? words[block + i]
                : w[i - 16] + (rotate(w[i - 15], 7) ^ rotate(w[i - 15], 18) ^ (w[i - 15] >>> 3))
                + w[i - 7] + (rotate(w[i - 2], 17) ^ rotate(w[i - 2], 19) ^ (w[i - 2] >>> 10));
        }
        let [a, b, c, d, e, f, g, h] = hash;
        for (let i = 0; i < 64; i++) {
            const t1 = h + (rotate(e, 6) ^ rotate(e, 11) ^ rotate(e, 25)) + ((e & f) ^ (~e & g)) + K[i] + w[i];
            const t2 = (rotate(a, 2) ^ rotate(a, 13) ^ rotate(a, 22)) + ((a & b) ^ (a & c) ^ (b & c));
            [a, b, c, d, e, f, g, h] = [(t1 + t2) | 0, a, b, c, (d + t1) | 0, e, f, g];
        }
        [a, b, c, d, e, f, g, h].forEach((value, i) => { hash[i] = (hash[i] + value) >>> 0; });
    }
    return hash.map((value) => value.toString(16).padStart(8, "0")).join("");
}

// Conservar los IDs aceptados; solo los slugs que exceden el límite de Google
// usan un ID determinista de 43 caracteres basado en el slug completo.
export const merchantId = (slug: string) => (slug.length <= 50 ? slug : `tc-${sha256(slug).slice(0, 40)}`);
