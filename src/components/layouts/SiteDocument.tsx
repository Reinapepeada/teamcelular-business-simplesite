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
        { media: "(prefers-color-scheme: dark)", color: "#0f172a" },
    ],
};

export default function SiteDocument({ children, head }: {
    readonly children: ReactNode;
    readonly head?: ReactNode;
}) {
    return (
        <html lang="es" className="dark" style={{ colorScheme: "dark" }} suppressHydrationWarning>
            {/* eslint-disable-next-line @next/next/no-head-element -- Documento raíz compartido del App Router. */}
            <head>
                <script id="clear-legacy-admin-session" dangerouslySetInnerHTML={{
                    __html: 'try { localStorage.removeItem("admin_auth_session"); } catch {}',
                }} />
                <link rel="preload" href="/fonts/inter/inter-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" fetchPriority="high" />
                {head}
            </head>
            <body className="font-inter bg-black text-[#f5f5f7] antialiased">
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
