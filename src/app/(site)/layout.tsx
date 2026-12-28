import { siteViewport } from "@/components/layouts/SiteDocument";
import SiteShell from "@/components/layouts/SiteShell";
import type { Metadata } from "next";
import { getSiteUrl } from "@/lib/seoMetadata";

const SITE_URL = getSiteUrl();

export const viewport = siteViewport;

export const metadata: Metadata = {
    metadataBase: new URL(SITE_URL),
    title: {
        default: "Team Celular | Servicio Técnico de Celulares en Buenos Aires",
        template: "%s",
    },
    description:
        "Servicio técnico de celulares en Recoleta y Belgrano, CABA. Pantalla, batería, pin de carga y placa, con presupuesto antes de reparar.",
    keywords: [
        "reparación celulares Buenos Aires",
        "servicio técnico celulares CABA",
        "reparación iPhone Argentina",
        "cambio pantalla celular Recoleta",
        "microelectrónica celulares",
        "reparación Samsung CABA",
        "service celulares Palermo",
        "garantía reparación celular",
        "presupuesto reparación celular",
    ],
    authors: [{ name: "Team Celular", url: SITE_URL }],
    creator: "Team Celular",
    publisher: "Team Celular",
    formatDetection: {
        email: true,
        address: true,
        telephone: true,
    },
    category: "Technology",
    classification: "Electronics Repair Service",
    referrer: "origin-when-cross-origin",
    robots: {
        index: true,
        follow: true,
        nocache: false,
        googleBot: {
            index: true,
            follow: true,
            noimageindex: false,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
        },
    },
    icons: {
        icon: [
            { url: "/favicon.ico", sizes: "any" },
            { url: "/icon.ico", sizes: "any" },
        ],
        apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
    },
    manifest: "/manifest.json",
    twitter: {
        card: "summary_large_image",
        site: "@teamcelular",
        creator: "@teamcelular",
        title: "Team Celular | Servicio Técnico de Celulares en Buenos Aires",
        description:
            "Reparación de celulares en Recoleta y Belgrano, CABA, con presupuesto antes de reparar.",
        images: {
            url: `${SITE_URL}/opengraph-image.png`,
            alt: "Team Celular - Servicio Técnico de Celulares en Buenos Aires",
        },
    },
    openGraph: {
        type: "website",
        locale: "es_AR",
        countryName: "Argentina",
        url: SITE_URL,
        siteName: "Team Celular",
        title: "Team Celular | Servicio Técnico Profesional de Celulares",
        description:
            "Reparación de celulares, tablets y notebooks en CABA, con presupuesto antes de reparar.",
        images: [
            {
                url: `${SITE_URL}/opengraph-image.png`,
                width: 1200,
                height: 630,
                alt: "Team Celular - Laboratorio de Reparación de Celulares en Buenos Aires",
                type: "image/png",
            },
        ],
    },
    verification: {
        google: process.env.GOOGLE_SITE_VERIFICATION || "",
    },
    other: {
        "msvalidate.01": "BB500831F8107860C73938B904721ED7",
        "geo.region": "AR-C",
        "geo.placename": "Buenos Aires, Argentina",
        "geo.position": "-34.597528;-58.403048",
        "ICBM": "-34.597528, -58.403048",
    },
};

export default function SiteLayout({ children }: { readonly children: React.ReactNode }) {
    return <SiteShell lang="es">{children}</SiteShell>;
}
