import Link from "next/link";
import InfoGuidePage, { DataBand, GuideSection, ShopNote } from "@/components/seo/InfoGuidePage";
import BandTable from "@/components/guides/BandTable";
import PowerBankCalculator from "@/components/guides/PowerBankCalculator";
import { INFO_GUIDES, infoGuide, infoGuideMetadata } from "@/lib/infoGuides";
import { BATTERY_PRICE_FLOOR, CHARGING_PORT_CLEANING_PRICE, formatArsPrice } from "@/lib/repairPrices";

const guide = infoGuide("powerBank");

export const metadata = infoGuideMetadata(guide);

const faq = [
  { question: "¿Cuántas cargas da un power bank de 10.000 mAh?", answer: "Entre 1,2 y 1,3 cargas completas en un celular de 5.000 mAh. Anker, que los fabrica, informa de 6.000 a 6.500 mAh útiles por cada 10.000 de etiqueta. El resto se pierde al subir la tensión de 3,7 V a 5 V, en el circuito y en calor." },
  { question: "¿Cuántas cargas da un power bank de 20.000 o de 30.000 mAh?", answer: "En un celular de 5.000 mAh, uno de 20.000 da entre 2,4 y 2,6 cargas completas y uno de 30.000, entre 3,6 y 3,9." },
  { question: "¿Puedo llevar un power bank de 20.000 mAh en el avión?", answer: "Sí, en el equipaje de mano. Son 74 Wh y el límite por unidad es de 100 Wh. Aerolíneas Argentinas acepta uno por pasajero; LATAM y JetSMART, dos." },
  { question: "¿Se puede despachar un power bank en la valija?", answer: "No. Las reglas de la OACI vigentes desde el 27 de marzo de 2026 lo permiten solo en la cabina, y las aerolíneas que vuelan desde Argentina dicen lo mismo." },
  { question: "¿Se puede usar el power bank durante el vuelo?", answer: "Aerolíneas Argentinas, LATAM y JetSMART lo prohíben. La OACI prohíbe recargar el power bank con la corriente del avión y desaconseja usarlo para cargar otro equipo a bordo." },
  { question: "¿Cómo paso mAh a Wh?", answer: "Dividí los mAh por 1.000 y multiplicá por 3,7, que es la tensión de la celda. Un power bank de 10.000 mAh tiene 37 Wh, uno de 20.000 tiene 74 Wh y uno de 27.000 llega a 99,9 Wh." },
];

export default function PowerBankGuide() {
  return (
    <InfoGuidePage
      guide={guide}
      eyebrow="Accesorios · Carga fuera de casa"
      lead={<>
        <p>Un power bank de 10.000 mAh carga un celular de 5.000 mAh una vez y un poco más, no dos. Entre 35 y 40 % de lo que dice la etiqueta se pierde antes de llegar a tu batería.</p>
        <p>Para volar cuentan los Wh, no los mAh: hasta 100 Wh por unidad y siempre en el equipaje de mano.</p>
      </>}
      keyPoints={[
        "Calculá de 6.000 a 6.500 mAh útiles por cada 10.000 de etiqueta.",
        "El más grande que sube al avión es el de 27.000 mAh: son 99,9 Wh.",
        "Aerolíneas Argentinas acepta uno solo por pasajero y no deja usarlo a bordo.",
      ]}
      toc={[
        { href: "#cargas", label: "Calculá las cargas" },
        { href: "#avion", label: "Reglas del avión" },
        { href: "#cual-comprar", label: "Cuál comprar" },
        { href: "#no-carga", label: "Si no carga" },
      ]}
      faq={faq}
      sources={[
        { href: "https://www.anker.com/blogs/power-banks/why-10000mah-power-bank-not-actually-10000mah", label: "Anker: capacidad útil de un power bank de 10.000 mAh (20 de julio de 2026)" },
        { href: "https://service.anker.com/article-description/Why-is-the-Rated-Capacity-of-Power-Banks-Lower-Than-Expected", label: "Anker: fórmula de mAh a Wh y pérdidas de conversión" },
        { href: "https://www.icao.int/es/news/new-power-bank-restrictions-will-safeguard-international-aviation", label: "OACI: restricciones para power banks (27 de marzo de 2026)" },
        { href: "https://www.iata.org/contentassets/6fea26dd84d24b26a7a1fd5788561d6e/passengers_travelling_with_lithium_batteries.pdf", label: "IATA: guía para pasajeros con baterías de litio (31 de marzo de 2026)" },
        { href: "https://www.iata.org/contentassets/6fea26dd84d24b26a7a1fd5788561d6e/dgr-68-es-2.3.b.pdf", label: "IATA: tabla 2.3.B de la edición 68, vigente desde el 1 de enero de 2027" },
        { href: "https://www.aerolineas.com.ar/franquicia-de-equipaje?tab=restringidos", label: "Aerolíneas Argentinas: artículos restringidos" },
        { href: "https://www.latamairlines.com/ar/es/centro-ayuda/preguntas/equipaje/articulos-restringidos/restringidos-cabina", label: "LATAM: artículos restringidos en cabina" },
        { href: "https://jetsmart.com/ar/es/PreguntasFrecuentes", label: "JetSMART: preguntas frecuentes" },
        { href: "https://ayuda.flybondi.com/es-419/article/108-que-elementos-no-puedo-llevar-en-mi-equipaje", label: "Flybondi: elementos que no podés llevar" },
      ]}
      related={[
        { href: "/tienda/categoria/power-bank", label: "Power banks en la tienda" },
        { href: INFO_GUIDES.cargador.path, label: "Qué cargador comprar" },
        { href: INFO_GUIDES.cargaInalambrica.path, label: "Carga inalámbrica Qi2 y MagSafe" },
        { href: INFO_GUIDES.bateria.path, label: "Baterías reemplazables 2027" },
        { href: "/reparaciones/cambio-pin-carga-caba", label: "Cambio de pin de carga" },
      ]}
    >
      <GuideSection id="cargas" title="¿Cuántas veces carga tu celular?">
        <p>La etiqueta cuenta los mAh a 3,7 V, que es la tensión de las celdas de adentro. El celular carga a 5 V o más. Subir la tensión cuesta energía, y el circuito y el cable se quedan con otra parte.</p>
        <p>Anker, que los fabrica, informa de 6.000 a 6.500 mAh útiles por cada 10.000 de etiqueta. Con esa cuenta trabaja la calculadora.</p>
        <PowerBankCalculator />
      </GuideSection>

      <GuideSection id="avion" title="¿Qué power bank podés subir al avión?">
        <p>Desde el 27 de marzo de 2026 la OACI, el organismo de la ONU para la aviación civil, fija tres reglas. Van solo en la cabina, nunca en la valija despachada. Son dos por pasajero como máximo. Y no se pueden recargar durante el vuelo.</p>
        <p>El tope por unidad es de 100 Wh. Hasta ahora la franja de 100 a 160 Wh se podía llevar con permiso de la aerolínea. La edición del reglamento de IATA que rige desde el 1 de enero de 2027 deja un solo límite: 100 Wh.</p>
        <p>Para pasar de mAh a Wh, dividí por 1.000 y multiplicá por 3,7. Un power bank de 20.000 mAh tiene 74 Wh. Uno de 30.000 tiene 111 Wh y se queda en tierra.</p>
        <DataBand label="Vuelos desde Argentina · Leído en la web de cada aerolínea el 1 de diciembre de 2026" title="Qué acepta cada aerolínea">
          <BandTable
            caption="Power banks permitidos por aerolínea"
            columns={["Aerolínea", "Cuántos", "Tope", "¿Se usa a bordo?"]}
            rows={[
              ["Aerolíneas Argentinas", "1 por pasajero", "100 Wh", "No"],
              ["LATAM", "2 por pasajero", "100 Wh", "No"],
              ["JetSMART", "2 por pasajero", "100 Wh, con el dato a la vista", "No"],
              ["Flybondi", "No nombra los power banks", "100 Wh para baterías de repuesto", "No lo aclara"],
            ]}
          />
          <p className="text-sm">Aerolíneas Argentinas y LATAM piden llevarlo bajo el asiento o en el bolsillo, no en el compartimento de arriba. Las reglas cambiaron en diciembre de 2025 y en marzo de 2026: confirmalas antes de viajar.</p>
        </DataBand>
        <p>JetSMART pide que los Wh se lean en el equipo. Si la etiqueta de tu power bank está borrada, sacale una foto a la caja o al manual antes de salir para el aeropuerto.</p>
      </GuideSection>

      <GuideSection id="cual-comprar" title="¿Cuál conviene comprar?">
        <p>Para todos los días, uno de 10.000 mAh. Alcanza para una carga completa. Si viajás o cargás dos equipos, andá a 20.000 mAh. Más de 27.000 no tiene sentido si pensás volar.</p>
        <p>Después de la capacidad, mirá los vatios de salida. Un power bank que entrega 10 W tarda horas con un celular que acepta 45 W. Lo explicamos en <Link href={INFO_GUIDES.cargador.path}>qué cargador comprar en 2027</Link>, y vale igual para la salida de un power bank.</p>
        <ShopNote title="Power banks en la tienda de Team Celular">
          <p>En cada ficha revisá capacidad, puertos y potencia de entrada y salida, y si incluye cable. Mirá los <Link href="/tienda/categoria/power-bank" prefetch={false}>power banks</Link> y los <Link href="/tienda/categoria/cargador-portatil" prefetch={false}>cargadores portátiles</Link> disponibles.</p>
        </ShopNote>
      </GuideSection>

      <GuideSection id="no-carga" title="¿Y si el celular no carga con el power bank?">
        <p>Probá el mismo cable y el mismo power bank con otro equipo. Si a ese sí lo carga, el problema está en tu celular. Muchas veces es pelusa compactada al fondo del pin de carga: el cable entra flojo o no llega a hacer tope.</p>
        <p>En Team Celular la limpieza del pin con microscopio cuesta de {formatArsPrice(CHARGING_PORT_CLEANING_PRICE.from)} a {formatArsPrice(CHARGING_PORT_CLEANING_PRICE.to)}. Si el conector está gastado, cotizamos el <Link href="/reparaciones/cambio-pin-carga-caba">cambio de pin de carga</Link>.</p>
        <p>Si necesitás el power bank todos los días para llegar a la noche, lo que está gastado es la batería del celular. El cambio arranca en {formatArsPrice(BATTERY_PRICE_FLOOR)} y lo explicamos en <Link href={INFO_GUIDES.bateria.path}>la guía de baterías para 2027</Link>.</p>
      </GuideSection>
    </InfoGuidePage>
  );
}
