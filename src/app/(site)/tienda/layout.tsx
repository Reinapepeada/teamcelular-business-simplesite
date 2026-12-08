import { Metadata } from "next";
import StoreCartLauncher from "@/components/store/StoreCartLauncher";

export const maxDuration = 30;

export const metadata: Metadata = {
  title: "Repuestos y Accesorios para Celulares | Team Celular",
  description:
    "Compra accesorios, fundas, cargadores, cables y repuestos para celulares con envio a todo CABA. Productos de calidad con garantia en Team Celular Buenos Aires.",
  keywords: [
    "tienda celulares Buenos Aires",
    "accesorios celular online",
    "comprar fundas celular CABA",
    "cargadores originales",
    "cables USB-C Lightning",
    "protector pantalla vidrio templado",
    "repuestos celulares Argentina",
    "auriculares inalambricos",
  ],
  alternates: {
    canonical: "https://teamcelular.com/tienda",
  },
  openGraph: {
    title: "Tienda Online | Team Celular Buenos Aires",
    description:
      "Accesorios y repuestos de calidad para tu celular con envio a todo CABA",
    type: "website",
    url: "https://teamcelular.com/tienda",
    locale: "es_AR",
    images: [
      {
        url: "https://teamcelular.com/images/cargadores.webp",
        width: 894,
        height: 858,
        alt: "Cargadores y cables para celulares",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tienda Online | Team Celular",
    description: "Accesorios y repuestos de calidad para tu celular",
    images: ["https://teamcelular.com/images/cargadores.webp"],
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
