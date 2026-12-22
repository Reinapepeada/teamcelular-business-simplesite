import { Metadata } from "next";
import StoreCartLauncher from "@/components/store/StoreCartLauncher";

export const maxDuration = 30;

export const metadata: Metadata = {
  title: "Repuestos y Accesorios para Celulares | Team Celular",
  description:
    "Cargadores, cables, auriculares y power banks con envío a todo el país o retiro en Recoleta. Si buscás un repuesto, consultanos la compatibilidad.",
  keywords: [
    "tienda celulares Buenos Aires",
    "accesorios celular online",
    "cargadores para celulares",
    "cables USB-C Lightning",
    "repuestos celulares Argentina",
    "auriculares inalámbricos",
  ],
  alternates: {
    canonical: "https://teamcelular.com/tienda",
  },
  openGraph: {
    title: "Tienda Online | Team Celular Buenos Aires",
    description:
      "Accesorios para tu celular con envío a todo el país o retiro en Recoleta.",
    type: "website",
    url: "https://teamcelular.com/tienda",
    locale: "es_AR",
    images: [
      {
        url: "https://teamcelular.com/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Tienda Online - Team Celular",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tienda Online | Team Celular",
    description: "Accesorios para tu celular con envío a todo el país o retiro en Recoleta.",
    images: ["https://teamcelular.com/opengraph-image.png"],
  },
};

export default function TiendaLayout({
  children,
}: {
  readonly children: React.ReactNode;
}) {
  return (
    <>
      {children}
      <StoreCartLauncher />
    </>
  );
}
