import type { Metadata } from "next";
import Link from "next/link";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";

const SITE_URL =
  process.env.NEXT_PUBLIC_BASE_URL?.trim() || "https://teamcelular.com";

export const metadata: Metadata = {
  title: "Política de Privacidad | Team Celular",
  description:
    "Política de privacidad y tratamiento de datos personales de Team Celular (Buenos Aires).",
  alternates: {
    canonical: `${SITE_URL}/privacidad`,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Política de Privacidad | Team Celular",
    description:
      "Política de privacidad y tratamiento de datos personales de Team Celular (Buenos Aires).",
    url: `${SITE_URL}/privacidad`,
    type: "website",
    locale: "es_AR",
    images: [
      {
        url: `${SITE_URL}/opengraph-image.png`,
        width: 1200,
        height: 630,
        alt: "Team Celular - Política de Privacidad",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Política de Privacidad | Team Celular",
    description:
      "Política de privacidad y tratamiento de datos personales de Team Celular (Buenos Aires).",
    images: [`${SITE_URL}/opengraph-image.png`],
  },
};

export default function PrivacidadPage() {
  return (
    <section className="container mx-auto w-full max-w-4xl px-6 py-12">
      <BreadcrumbJsonLd
        items={[
          { name: "Inicio", url: `${SITE_URL}/` },
          { name: "Política de privacidad", url: `${SITE_URL}/privacidad` },
        ]}
      />

      <nav className="mb-8 text-sm text-tc-graphite dark:text-tc-ash">
        <ol className="flex items-center gap-2">
          <li>
            <Link href="/" className="hover:text-tc-link-ink dark:hover:text-tc-link transition-colors">
              Inicio
            </Link>
          </li>
          <li>/</li>
          <li className="text-tc-link-ink dark:text-tc-link font-semibold">Privacidad</li>
        </ol>
      </nav>

      <header className="mb-10 space-y-3">
        <h1 className="tc-display">
          Política de privacidad
        </h1>
        <p className="text-tc-graphite dark:text-tc-ash">
          Última actualización: 28 de diciembre de 2026.
        </p>
      </header>

      <article className="prose prose-slate max-w-none dark:prose-invert">
        <h2>1. Qué datos podemos procesar</h2>
        <ul>
          <li>
            Datos de contacto que nos compartís al escribirnos (por ejemplo,
            nombre, teléfono, email).
          </li>
          <li>
            Información del equipo para presupuestar (marca, modelo, falla,
            fotos o descripciones).
          </li>
          <li>
            Datos técnicos de navegación/medición para mejorar el sitio
            (métricas agregadas de rendimiento y uso).
          </li>
        </ul>

        <h2>2. Cómo los usamos</h2>
        <ul>
          <li>Responder consultas y presupuestos.</li>
          <li>Brindar soporte, seguimiento y coordinación de servicios.</li>
          <li>Mejorar rendimiento, seguridad y experiencia del sitio.</li>
        </ul>

        <h2>3. Herramientas y terceros</h2>
        <p>
          Podemos utilizar servicios de terceros para analítica y performance
          (por ejemplo, Vercel Analytics/Speed Insights) y para comunicación
          (por ejemplo, WhatsApp, email). Cada proveedor tiene sus propias
          políticas.
        </p>
        <p>
          Usamos PostHog y Google Analytics para medir visitas, origen de campañas,
          uso del presupuesto, clics de contacto, navegación, rendimiento y el
          recorrido de la tienda, incluido el pago confirmado al volver al sitio.
          Los eventos personalizados no incluyen respuestas del formulario,
          correos, teléfonos, direcciones de entrega ni textos de WhatsApp.
          En PostHog no grabamos sesiones, excluimos el panel administrativo y
          quitamos parámetros y fragmentos de las URLs. Conservamos únicamente
          etiquetas de campaña filtradas y usamos una referencia transformada
          para evitar contar dos veces una compra. PostHog aloja estos
          datos en su región de Estados Unidos y utiliza un identificador anónimo
          del navegador para relacionar las visitas.
        </p>
        <p>
          También usamos PostHog para detectar errores técnicos en páginas públicas.
          Enviamos el tipo de error y su ubicación en el código compilado, sin el
          mensaje original, variables, cabeceras, cookies ni contenido de solicitudes.
          Los errores del servidor usan un identificador aleatorio por error.
        </p>
        <p>
          En las páginas del sitio también cargamos Microsoft Clarity, que graba
          la sesión de navegación y arma mapas de calor: recorrido entre páginas,
          clics, desplazamiento y lo que se muestra en pantalla. Se carga aunque
          el navegador envíe la señal «No rastrear» y usa cookies propias.
          Microsoft procesa esos datos según su{" "}
          <a href="https://privacy.microsoft.com/es-ar/privacystatement" target="_blank" rel="noopener noreferrer">
            declaración de privacidad
          </a>
          .
        </p>

        <h2>4. Redes sociales e integraciones (TikTok, Instagram, Facebook, YouTube)</h2>
        <p>
          Team Celular usa una herramienta interna de programación de
          publicaciones para gestionar sus propias cuentas oficiales en redes
          sociales. Cuando conectamos una cuenta mediante el inicio de sesión
          oficial de cada plataforma (por ejemplo, TikTok Login Kit o Meta), la
          herramienta recibe solo los permisos que autorizamos explícitamente.
        </p>
        <ul>
          <li>
            <strong>Datos que recibimos:</strong> información básica del perfil
            de nuestra propia cuenta (identificador, nombre visible, avatar,
            enlace de perfil), estadísticas de la cuenta (seguidores, me gusta,
            cantidad de videos) y la lista y métricas de nuestros propios videos
            publicados.
          </li>
          <li>
            <strong>Para qué los usamos:</strong> subir y publicar los videos que
            producimos en nuestras cuentas, programar publicaciones y medir el
            rendimiento de nuestro contenido. No usamos estos datos para
            publicidad dirigida ni los vendemos o compartimos con terceros.
          </li>
          <li>
            <strong>Datos de otros usuarios:</strong> no accedemos a perfiles,
            mensajes ni contenido de otras personas a través de estas
            integraciones.
          </li>
          <li>
            <strong>Almacenamiento y seguridad:</strong> los tokens de acceso se
            guardan cifrados en un servidor propio con acceso restringido y se
            usan solo para las funciones descriptas.
          </li>
          <li>
            <strong>Revocación y eliminación:</strong> el acceso puede revocarse
            en cualquier momento desde la configuración de aplicaciones
            autorizadas de cada plataforma. Al desconectar una cuenta, eliminamos
            sus tokens y los datos asociados en un plazo máximo de 30 días. Para
            solicitar la eliminación, escribí a{" "}
            <a href="mailto:teamcelular.arg@gmail.com">teamcelular.arg@gmail.com</a>.
          </li>
        </ul>

        <h2>5. Cookies</h2>
        <p>
          El sitio puede usar cookies/almacenamiento local para funcionalidades
          y medición. Podés administrar cookies desde tu navegador.
        </p>

        <h2>6. Conservación</h2>
        <p>
          Conservamos la información el tiempo necesario para gestionar
          consultas, presupuestos y servicios, o para cumplir obligaciones
          legales.
        </p>

        <h2>7. Derechos</h2>
        <p>
          Podés solicitar acceso, actualización o eliminación de tus datos
          escribiendo a{" "}
          <a href="mailto:teamcelular.arg@gmail.com">teamcelular.arg@gmail.com</a>.
        </p>

        <h2>8. Cambios</h2>
        <p>
          Podemos actualizar esta política. La versión vigente estará publicada
          en esta página.
        </p>

        <h2>9. Contacto</h2>
        <p>
          Para consultas sobre privacidad, escribinos a{" "}
          <a href="mailto:teamcelular.arg@gmail.com">teamcelular.arg@gmail.com</a>{" "}
          o visitá{" "}
          <Link href="/contacto">Contacto</Link>.
        </p>
      </article>
    </section>
  );
}

