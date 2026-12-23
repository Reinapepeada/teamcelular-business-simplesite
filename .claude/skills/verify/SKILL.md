---
name: verify
description: Levanta teamcelular.com contra la API ficticia y comprueba un cambio en el navegador. Usar antes de mostrar o dar por terminado un cambio visible de la web o la tienda.
---

# Verificar un cambio de la web

Todo corre en esta máquina con datos ficticios. No usar el `.env` ni servicios reales.

1. Levantar la API ficticia y la web, cada una en segundo plano:

   ```bash
   node tests/fixtures/commerce-api.mjs
   NEXT_PUBLIC_BASE_URL=http://127.0.0.1:3100 NEXT_PUBLIC_STORE_API_URL=http://127.0.0.1:3101 \
     NEXT_PUBLIC_API_URL=http://127.0.0.1:3101 npm run dev -- --hostname 127.0.0.1 --port 3100
   ```

   Están listas cuando responden `http://127.0.0.1:3101/health` y `http://127.0.0.1:3100/`.

2. Recorrer la página que cambió, en escritorio y a 375 px de ancho. Para la tienda, el producto de prueba es `/tienda/funda-prueba`.
3. Probar algo que deba fallar. `http://127.0.0.1:3101/__fixture/seo?failure=listing` hace fallar el catálogo y `?failure=` lo restablece.
4. Si cambió contenido, revisar en el HTML servido el título, la descripción, el canonical y los datos estructurados.
5. Revisar la consola del navegador y sacar una captura.
6. Cerrar los dos procesos y correr `bash scripts/check.sh`. Si el cambio toca la tienda, correr también `npm run test:browser -- tests/store`, que levanta sus propios servidores en los mismos puertos.

Mostrar la captura y decir qué no se pudo comprobar. Las reseñas de Google no cargan en local ni en el preview.
