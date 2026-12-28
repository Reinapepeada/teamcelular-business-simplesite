import "@/app/globals.css";
import { ThemeProvider } from "@/app/providers";
import type { Viewport } from "next";
import type { ReactNode } from "react";

export const siteViewport: Viewport = {
    width: "device-width",
    initialScale: 1,
    maximumScale: 5,
    themeColor: [
        { media: "(prefers-color-scheme: light)", color: "#ffffff" },
        { media: "(prefers-color-scheme: dark)", color: "#000000" },
    ],
};

// Si el optimizador de imágenes falla (Vercel responde 402 con la cuota agotada), la imagen pide el
// archivo original. Con el optimizador disponible no hace nada. Va en el <head>, antes de cualquier
// <img>, y escucha en captura porque el error de carga de una imagen no burbujea.
const IMAGE_FALLBACK_SCRIPT = `addEventListener("error", function (event) {
  var img = event.target;
  if (!img || img.tagName !== "IMG") return;
  var failed = img.currentSrc || img.src;
  if (failed.indexOf("/_next/image?") < 0) return;
  var original = new URL(failed, location.href).searchParams.get("url");
  if (!original) return;
  img.removeAttribute("srcset");
  img.src = original;
}, true);`;

export default function SiteDocument({ children, head, lang = "es" }: {
    readonly children: ReactNode;
    readonly head?: ReactNode;
    readonly lang?: "es" | "en";
}) {
    return (
        <html lang={lang} className="dark" style={{ colorScheme: "dark" }} suppressHydrationWarning>
            {/* eslint-disable-next-line @next/next/no-head-element -- Documento raíz compartido del App Router. */}
            <head>
                <script id="clear-legacy-admin-session" dangerouslySetInnerHTML={{
                    __html: 'try { localStorage.removeItem("admin_auth_session"); } catch {}',
                }} />
                <script id="image-optimizer-fallback" dangerouslySetInnerHTML={{ __html: IMAGE_FALLBACK_SCRIPT }} />
                <link rel="preload" href="/fonts/hanken-grotesk/latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" fetchPriority="high" />
                <link rel="preload" href="/fonts/big-shoulders/semibold-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
                {head}
            </head>
            <body className="font-sans bg-tc-canvas text-tc-silk antialiased">
                <ThemeProvider
                    attribute="class"
                    defaultTheme="dark"
                    forcedTheme="dark"
                    enableSystem={false}
                    storageKey="teamcelular-theme"
                    disableTransitionOnChange
                >
                    {children}
                </ThemeProvider>
            </body>
        </html>
    );
}
