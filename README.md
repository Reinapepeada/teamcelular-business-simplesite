# 📱 Tienda de Reparaciones de Celulares y Accesorios 🛠️
¡Bienvenido/a a la Tienda de Reparaciones de Celulares y Accesorios! Este proyecto es una landing page desarrollada en Next.js utilizando NextUI y Tailwind CSS. La aplicación está desplegada en Vercel para una fácil visualización y acceso.

## Descripción del Proyecto 🚀
La Tienda de Reparaciones de Celulares y Accesorios es una plataforma diseñada para ofrecer servicios de reparación de celulares y venta de accesorios relacionados. La landing page presenta una interfaz limpia y fácil de navegar, que muestra información sobre los servicios de reparación disponibles, así como una selección de accesorios para celulares.

## Tecnologías Utilizadas 💻
Next.js: Next.js es un framework de React que permite construir aplicaciones web de manera rápida y eficiente, con funcionalidades avanzadas como renderizado del lado del servidor y generación de sitios estáticos.
NextUI: NextUI es una biblioteca de componentes para Next.js que facilita el diseño de interfaces de usuario consistentes y atractivas.
Tailwind CSS: Tailwind CSS es un framework de utilidades CSS que permite diseñar rápidamente interfaces de usuario personalizadas sin tener que escribir CSS personalizado.
Vercel: Vercel es una plataforma de alojamiento web que permite desplegar aplicaciones web de manera sencilla y rápida, con integraciones continuas y despliegue automático.
Cómo Contribuir 🤝
¡Agradecemos tus contribuciones a este proyecto! Si deseas mejorar la landing page, agregar nuevas características o solucionar problemas, siéntete libre de hacer un fork del repositorio y enviar un pull request con tus cambios.

## Para contribuir, sigue estos pasos:

Haz un fork del repositorio.
Clona tu fork a tu máquina local: git clone https://github.com/TU_USUARIO/tienda-reparaciones-celulares.git
Crea una nueva rama para tu funcionalidad: git checkout -b nueva-funcionalidad
Realiza tus cambios y haz commit: git commit -am 'Agrega nueva funcionalidad'
Sube tus cambios a tu repositorio: git push origin nueva-funcionalidad
Crea un nuevo pull request en GitHub.

## Despliegue 🚀
Este proyecto está desplegado en Vercel y puedes acceder a él.  https://teamcelular.com 

El contrato de deploy, las señales que deben aprobar un PR y las acciones administrativas pendientes están en [DEPLOYMENT.md](DEPLOYMENT.md). Antes de integrar se exige `validate` y el status `Vercel` del último commit del PR, además de verificar el preview. Un build aislado en CI o un deploy de producción posterior no sustituyen esa validación.

## SEO y descubrimiento por IA 📈
- El sitio define metadatos enriquecidos (Open Graph, Twitter y keywords) enfocados en "reparación de celulares" para mejorar el posicionamiento en buscadores.
- Se añadió marcado estructurado JSON-LD (LocalBusiness, Service y WebSite) para ayudar a Google, Bing y modelos como ChatGPT, Gemini o Claude a comprender la propuesta de valor y ofrecer respuestas relevantes.
- Mantené actualizado el archivo `.env` con `NEXT_PUBLIC_BASE_URL` para que el sitemap y el `robots.txt` apunten a la URL correcta.
- Para mantener la autoridad SEO, generá contenido original, obtené reseñas verificadas y actualizá periódicamente la información de servicios, horarios y precios.
- Si lanzás nuevas secciones, recordá enlazarlas desde la página principal y agregarlas a `src/app/sitemap.ts` para facilitar el rastreo.
- Ejecuta auditorías Lighthouse enfocadas en SEO cuando hagas cambios relevantes: `npm run seo:audit` genera reportes HTML y JSON en la carpeta `reports/`.

### Estrategia off-site y directorios locales 🌐
- Reclamá y optimizá tus perfiles en Google Business Profile, Bing Places, Yelp, Apple Maps y Páginas Amarillas. Asegurate de usar la misma NAP (Name, Address, Phone) que en el sitio.
- Pedí reseñas auténticas a clientes satisfechos y respondé públicamente para mejorar señales de confianza.
- Sumá enlaces de calidad desde cámaras de comercio, blogs de tecnología locales y medios especializados. Incluí enlaces hacia `https://teamcelular.com/presupuesto-reparacion` para reforzar la landing principal.
- Documentá promociones y eventos en redes sociales enlazando al sitio para que los motores de búsqueda detecten actividad constante.

### Preparación para modelos de lenguaje (LLM) 🤖
- Mantén un resumen de servicios y horarios en páginas accesibles (por ejemplo `/guias` o un feed JSON) para que asistentes como ChatGPT puedan aprender sobre la marca.
- Agregá campos `sameAs` y `knowsAbout` al JSON-LD cuando abras nuevos canales oficiales (LinkedIn, TikTok, etc.).
- Verificá que las páginas clave (inicio, presupuesto, contacto) tengan contenido orientado a consultas conversacionales como "¿Dónde reparo mi celular en CABA?".
- Si publicás artículos técnicos, enlazalos entre sí y hacia la landing principal usando texto descriptivo (anchor text) con palabras clave.

## Analítica de PostHog

La integración de Vercel administra `NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN` y
`NEXT_PUBLIC_POSTHOG_HOST`. Sin ambas variables no se inicializa PostHog. Para
desarrollo local se pueden definir manualmente en la configuración local, pero
el SDK sólo envía datos desde `teamcelular.com` y `www.teamcelular.com`.

Se miden adquisición, interacción, consultas y el recorrido de compra según el
[plan de medición](docs/analytics/MEASUREMENT_PLAN.md). `lead_form_submit` indica
la apertura de WhatsApp desde el presupuesto; no acredita un mensaje entregado.
`purchase` requiere una confirmación de la API al regresar del pago. Se excluyen
respuestas, contactos, direcciones, URLs completas, perfiles personales,
grabaciones, autocaptura, logs y flags. `/checkout` sólo permite resultados de
pago y errores controlados. `/api` queda fuera de la medición y las rutas del
antiguo panel `/admin` devuelven 404. Se respeta Do Not Track.
Pruebas: `npm test` y `npm run test:browser`. Instalación según la
[guía oficial de Next.js](https://posthog.com/docs/libraries/next-js).

También se capturan errores no controlados del navegador y errores de solicitudes
Next.js en producción. Sólo se envían el tipo de error, la ruta pública y las
ubicaciones de código compilado; se descartan mensajes libres, variables,
cabeceras, cookies y cuerpos de solicitudes. La excepción conserva su traza,
pero reemplaza su mensaje por «Error de la aplicación». Los errores no incluyen
identidad de cliente; en servidor se usa un identificador aleatorio por error.
La captura del servidor requiere `VERCEL_ENV=production` y el origen público en
`NEXT_PUBLIC_BASE_URL`, además de las mismas dos variables de PostHog del navegador.
Antes de activar esta captura, comprobar en la facturación de PostHog que
`Error tracking` tiene límite de gasto USD 0. El 28/10/2026 se verificó este
límite, junto con `Inbox`, mediante el conector oficial. La cuota gratuita de
errores es de 100.000 excepciones por mes; el límite de gasto evita excedentes pagos.
La subida de sourcemaps queda pendiente de una clave específica de PostHog;
no se publica el código fuente ni se crea una clave personal automáticamente.

## Kit de visibilidad IA de Fardo

La ficha pública `/ai` y los archivos del kit reutilizan `businessProfile.ts`
y las preguntas frecuentes de la portada. Los enlaces prioritarios están en
`aiVisibility.ts`; los cambios de datos se publican con el deploy del sitio.

El collector se activa sólo cuando existe `FARDO_CRAWLER_SECRET` en el entorno
del servidor. La clave corresponde a la fuente activa de `teamcelular.com` en
Fardo; el titular debe cargarla directamente en las variables de producción de
Vercel y volver a desplegar el commit aprobado. Nunca se guarda en el repositorio.
Sin esa variable no se envía nada. El collector reconoce nombres de bots por
su user-agent, sin verificar sus IP: esos eventos no acreditan citas ni visitas
humanas. Envía a Fardo sólo host público, ruta de una lista cerrada, nombre
normalizado del bot, fecha e identificador aleatorio; omite queries, IP, cookies,
referrer y user-agent original. Las fallas no bloquean la navegación.

## Licencia 📝
Este proyecto está bajo la licencia MIT.

### ¡Gracias por tu interés en nuestro proyecto!
