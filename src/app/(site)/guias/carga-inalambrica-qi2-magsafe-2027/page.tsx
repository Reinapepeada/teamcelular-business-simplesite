import Link from "next/link";
import { BsBatteryCharging, BsCreditCard, BsLightningCharge, BsMagnet, BsPatchCheck, BsPhone, BsPlug, BsThermometerHalf } from "react-icons/bs";
import InfoGuidePage, { DataBand, GuideSection, ShopNote } from "@/components/seo/InfoGuidePage";
import BandTable from "@/components/guides/BandTable";
import ChoiceAdvisor, { type AdvisorOption } from "@/components/guides/ChoiceAdvisor";
import { IconSteps } from "@/components/guides/GuideVisuals";
import { INFO_GUIDES, infoGuide, infoGuideMetadata } from "@/lib/infoGuides";
import { CHARGING_PORT_CLEANING_PRICE, CHARGING_PORT_PRICE, formatArsPrice } from "@/lib/repairPrices";

const guide = infoGuide("cargaInalambrica");
const WPC_DB = "https://jpsapi.wirelesspowerconsortium.com/products/qi";
const APPLE_MAGSAFE = "https://support.apple.com/en-us/105047";

export const metadata = infoGuideMetadata(guide);

// Vatios de carga inalámbrica que publica cada fabricante, leídos el 1 de diciembre de 2026.
const PHONES: (AdvisorOption & { watts: string; magnets: string })[] = [
  { label: "iPhone 17 y 18 Pro", watts: "25 W", magnets: "Sí", heading: "25 W con imanes", body: "iPhone 17, 17 Pro, 17 Pro Max, 18 Pro y 18 Pro Max llegan a 25 W. Hace falta un cargador MagSafe de los nuevos y un adaptador de 30 W o más. El iPhone Air queda en 20 W y el 17e en 15 W." },
  { label: "iPhone 16", watts: "22,5 a 25 W", magnets: "Sí", heading: "22,5 o 25 W, según el modelo", body: "16 Plus y 16 Pro Max llegan a 25 W. El 16 y el 16 Pro tienen un pico de 22,5 W. El 16e no tiene MagSafe: carga por Qi a 7,5 W." },
  { label: "iPhone 12 a 15", watts: "15 W", magnets: "Sí", heading: "15 W con imanes", body: "Cargan a 15 W con un cargador MagSafe y un adaptador de 20 W o más. Los 12 mini y 13 mini quedan en 12 W. Un cargador de 25 W no los acelera." },
  { label: "Galaxy S26", watts: "15 a 25 W", magnets: "Con funda", heading: "Sin imanes: necesita funda magnética", body: "S26 carga a 15 W, S26+ a 20 W y S26 Ultra a 25 W. No traen imanes: Samsung pide una funda Qi2 Ready para que el cargador se alinee. Los 25 W del Ultra exigen el adaptador Samsung de 45 W." },
  { label: "Pixel 10 y 11", watts: "15 a 25 W", magnets: "Sí", heading: "Imanes Pixelsnap", body: "Toda la familia Pixel 11 y el Pixel 10 Pro XL llegan a 25 W, con un adaptador de 35 W o más. Pixel 10 y 10 Pro quedan en 15 W. El Pixel 10a no tiene imanes y carga a 10 W." },
  { label: "Motorola edge y razr", watts: "15 a 30 W", magnets: "No lo informa", heading: "15 W en los edge, 30 W en el razr 70 ultra", body: "Motorola Argentina informa 15 W para los edge 60 pro, edge 70 y edge 70 pro, y para el razr 70. El razr 70 ultra llega a 30 W. No dice si traen imanes." },
  { label: "Galaxy A y Redmi Note", watts: "No tiene", magnets: "No", heading: "Sin carga inalámbrica", body: "La tabla de Samsung no lista carga inalámbrica para los Galaxy A26, A36, A37, A56 y A57. Xiaomi tampoco la incluye en el Redmi Note 15 Pro+ 5G. Un cargador inalámbrico no les sirve." },
];

const faq = [
  { question: "¿Qué es Qi2?", answer: "Es la versión 2 del estándar de carga inalámbrica Qi. Suma un anillo de imanes que alinea el teléfono con el cargador, basado en el MagSafe que Apple cedió al consorcio. Nació con 15 W y en julio de 2025 se anunció Qi2 25W." },
  { question: "¿Qué iPhone cargan a 25 W sin cable?", answer: "iPhone 16 Plus, 16 Pro Max, 17, 17 Pro, 17 Pro Max, 18 Pro, 18 Pro Max y Duo. Apple pide un cargador MagSafe de los modelos nuevos y un adaptador de 30 W o más. Con el MagSafe anterior cargan a 15 W." },
  { question: "¿El Galaxy S26 tiene imanes para la carga inalámbrica?", answer: "No. Es Qi2 Ready: carga a 15, 20 o 25 W según el modelo, y necesita una funda Qi2 Ready para pegarse al cargador magnético." },
  { question: "¿La carga inalámbrica gasta más la batería?", answer: "Calienta más. iFixit midió un iPhone 15 Pro: la batería llegó a unos 30 °C con cable y a casi 40 °C con MagSafe. Apple pide evitar más de 35 °C y avisa que el software puede frenar la carga por encima de 80 % si el equipo está caliente." },
  { question: "¿Un cargador MagSafe sirve para un Android?", answer: "Para los que tienen imanes Qi2, sí. Google indica que los Pixel 10 y 11 cargan con MagSafe: hasta 15 W con el modelo de 2024 y 5 W con el de 2020. En un equipo sin imanes hace falta una funda magnética." },
];

function AlignmentFigure() {
  return (
    <figure className="rounded-[28px] bg-tc-charcoal p-5 sm:p-7">
      <svg viewBox="0 0 520 190" role="img" aria-label="A la izquierda, la bobina del cargador y la del teléfono alineadas dentro del anillo de imanes. A la derecha, las dos bobinas corridas en un cargador sin imanes." className="h-auto w-full">
        <g fill="none" strokeWidth="6">
          <circle cx="130" cy="85" r="62" stroke="#6aa6ff" strokeDasharray="14 9" />
          <circle cx="130" cy="85" r="38" stroke="#f5f5f7" />
          <circle cx="130" cy="85" r="27" stroke="#86868b" />
          <circle cx="372" cy="85" r="38" stroke="#f5f5f7" />
          <circle cx="412" cy="100" r="27" stroke="#86868b" />
        </g>
        <g fill="#f5f5f7" fontSize="17" fontWeight="600" textAnchor="middle">
          <text x="130" y="178">Con imanes: alineadas</text>
          <text x="390" y="178">Sin imanes: corridas</text>
        </g>
      </svg>
      <figcaption className="mt-4 border-t border-tc-graphite pt-4 text-sm text-tc-ash">Círculo blanco: bobina del teléfono. Gris: bobina del cargador. Punteado azul: anillo de imanes. Es un esquema, no está a escala.</figcaption>
    </figure>
  );
}

export default function WirelessChargingGuide() {
  return (
    <InfoGuidePage
      guide={guide}
      eyebrow="Accesorios · Carga sin cable"
      lead={<>
        <p>La novedad es que la carga inalámbrica llega a 25 W y que los imanes dejaron de ser cosa de Apple. Los iPhone 17 y 18 Pro, el Galaxy S26 Ultra y toda la familia Pixel 11 cargan a 25 W.</p>
        <p>Antes de comprar un cargador, mirá dos datos de tu celular: cuántos vatios acepta sin cable y si trae imanes. Los Galaxy A de 2025 y 2026 no tienen carga inalámbrica.</p>
      </>}
      keyPoints={[
        "25 W: iPhone 17 y 18 Pro, 16 Plus y 16 Pro Max, Galaxy S26 Ultra, Pixel 10 Pro XL y Pixel 11.",
        "Los Galaxy S26 no traen imanes: necesitan una funda Qi2 Ready.",
        "Los Galaxy A de 2025 y 2026 y el Redmi Note 15 Pro+ no tienen carga inalámbrica.",
      ]}
      toc={[
        { href: "#tu-celular", label: "Vatios por modelo" },
        { href: "#qi2", label: "Qué es Qi2" },
        { href: "#cargador", label: "Qué cargador pedir" },
        { href: "#calor", label: "Calor y eficiencia" },
        { href: "#no-carga", label: "Si no carga" },
      ]}
      faq={faq}
      links={[
        { href: WPC_DB, label: "Wireless Power Consortium: productos certificados", note: "Buscá ahí la marca y el modelo del cargador." },
        { href: APPLE_MAGSAFE, label: "Apple: cómo usar el cargador MagSafe", note: "Vatios por modelo de iPhone y adaptador necesario." },
        { href: "https://support.google.com/pixelphone/answer/16479972", label: "Google: carga inalámbrica de los Pixel", note: "Vatios y adaptador por modelo." },
        { href: "https://www.samsung.com/us/support/answer/ANS10010342/", label: "Samsung: carga inalámbrica de los Galaxy S26", note: "Vatios por modelo." },
      ]}
      sources={[
        { href: "https://www.wirelesspowerconsortium.com/media/w0ha5cbk/qi2-certification-rolls-out-news-release-11132023.pdf", label: "WPC: lanzamiento de la certificación Qi2 (15 de noviembre de 2023)" },
        { href: "https://www.wirelesspowerconsortium.com/media/wvsmia32/qi2-25w-news-release-v72.pdf", label: "WPC: anuncio de Qi2 25W (23 de julio de 2025)" },
        { href: APPLE_MAGSAFE, label: "Apple: cargador MagSafe y vatios por modelo (18 de septiembre de 2026)" },
        { href: "https://support.apple.com/en-us/108377", label: "Apple: carga inalámbrica, calor y objetos entre el teléfono y el cargador" },
        { href: "https://www.samsung.com/us/support/answer/ANS10010342/", label: "Samsung: carga inalámbrica de la serie Galaxy S26" },
        { href: "https://support.google.com/pixelphone/answer/16479972", label: "Google: carga inalámbrica en Pixel" },
        { href: "https://www.motorolanews.com/ar/motorola-edge-70-pro-lanzamiento-argentina/", label: "Motorola Argentina: lanzamiento del edge 70 pro (27 de mayo de 2026)" },
        { href: "https://www.ifixit.com/News/94409/wireless-charging-trading-efficiency-for-convenience", label: "iFixit: energía y temperatura de la carga inalámbrica (18 de abril de 2024)" },
      ]}
      related={[
        { href: "/tienda/categoria/cargador", label: "Cargadores en la tienda" },
        { href: INFO_GUIDES.cargador.path, label: "Qué cargador comprar" },
        { href: INFO_GUIDES.powerBank.path, label: "Power bank: cargas y avión" },
        { href: "/guias/pin-de-carga-suelto-solucion", label: "Pin de carga dañado" },
      ]}
    >
      <GuideSection id="tu-celular" title="¿Cuántos vatios acepta tu celular sin cable?" icon={<BsPhone />}>
        <p>El número lo pone el teléfono, no el cargador. Un cargador de 25 W en un celular de 15 W carga a 15.</p>
        <ChoiceAdvisor title="Elegí tu celular" legend="Modelo" name="inalambrica-modelo" options={PHONES} />
        <DataBand label="Datos de cada fabricante · Leídos el 1 de diciembre de 2026" title="Carga inalámbrica por modelo">
          <BandTable caption="Vatios de carga inalámbrica e imanes por modelo" columns={["Modelo", "Sin cable", "Imanes"]} rows={PHONES.map((phone) => [phone.label, phone.watts, phone.magnets])} />
        </DataBand>
      </GuideSection>

      <GuideSection id="qi2" title="¿Qué es Qi2 y para qué sirven los imanes?" icon={<BsMagnet />}>
        <p>Qi2 es la segunda versión del estándar de carga inalámbrica. Su cambio principal es un anillo de imanes que centra el teléfono sobre el cargador. Viene del MagSafe de Apple, que la empresa cedió al consorcio que mantiene el estándar.</p>
        <AlignmentFigure />
        <p>La carga inalámbrica pasa energía entre dos bobinas. Si quedan corridas, parte de esa energía se pierde en calor. iFixit lo midió con un iPhone 15 Pro: para llenar la batería gastó 23,3 Wh con MagSafe y 33,9 Wh con un cargador Qi mal alineado.</p>
        <p>Qi2 arrancó con 15 W. En julio de 2025 el consorcio anunció Qi2 25W, casi 70 % más potencia. Y hay una categoría intermedia: «Qi2 Ready» es un teléfono sin imanes que necesita una funda aprobada para comportarse como Qi2. Ahí están los Galaxy S25 y S26.</p>
      </GuideSection>

      <GuideSection id="cargador" title="¿Qué cargador pedir?" icon={<BsPlug />}>
        <IconSteps numbered={false} steps={[
          { icon: <BsPatchCheck />, title: "Que diga «Qi2 certified»", text: <p>El consorcio aclara que «Qi2 compatible» o «Qi2 enabled» indican un producto sin certificar. Los certificados figuran en <a href={WPC_DB} rel="noopener noreferrer">su base pública</a>.</p> },
          { icon: <BsLightningCharge />, title: "Los vatios de tu teléfono, no más", text: <p>Para un iPhone 12 a 15 alcanza uno de 15 W. Los de 25 W rinden en los modelos de la tabla que llegan a esa potencia.</p> },
          { icon: <BsPlug />, title: "El adaptador también cuenta", text: <p>Apple pide 30 W o más para los 25 W de MagSafe. Google pide 35 W. Samsung exige su adaptador de 45 W para los 25 W del S26 Ultra.</p> },
          { icon: <BsCreditCard />, title: "Nada entre el teléfono y el cargador", text: <p>Apple y Google piden no dejar tarjetas, llaves ni objetos metálicos en el medio. Una funda gruesa o metálica frena la carga.</p> },
        ]} />
        <p>Los cargadores Qi certificados funcionan entre versiones. Un iPhone sobre un cargador Qi común, sin imanes, carga a 7,5 W como máximo.</p>
        <ShopNote title="Cargadores inalámbricos en la tienda de Team Celular">
          <p>Antes de elegir, compará los vatios de la ficha con los de tu celular y fijate si incluye el adaptador de pared. Están junto al resto de los <Link href="/tienda/categoria/cargador" prefetch={false}>cargadores</Link>. Para cargar por cable, mirá <Link href={INFO_GUIDES.cargador.path}>qué cargador comprar en 2027</Link>.</p>
        </ShopNote>
      </GuideSection>

      <GuideSection id="calor" title="¿Carga más lento y calienta más que el cable?" icon={<BsThermometerHalf />}>
        <p>Sí, las dos cosas. Un iPhone 17 acepta 40 W por cable y 25 W sin él. Y en la misma prueba de iFixit, cargar por cable gastó 18,3 Wh contra 23,3 Wh de MagSafe. La batería llegó a unos 30 °C con cable y a casi 40 °C sin él.</p>
        <p>Apple avisa que, si el equipo está caliente, el software puede limitar la carga por encima de 80 %. Y recomienda no pasar los 35 °C. Por qué importa lo explicamos en <Link href={`${INFO_GUIDES.bateria.path}#cuidado`}>qué gasta la batería antes de tiempo</Link>.</p>
        <p>Nuestra recomendación: inalámbrica en el escritorio o la mesa de luz, donde importa la comodidad. Cable cuando necesitás cargar rápido. En el auto, Apple advierte que la vibración puede mover el teléfono y cortar la carga.</p>
      </GuideSection>

      <GuideSection id="no-carga" title="¿Y si dejó de cargar por cable y solo carga sin cable?" icon={<BsBatteryCharging />}>
        <p>Entonces el problema está en el puerto, y la base inalámbrica lo está tapando. Muchas veces es pelusa compactada al fondo del pin de carga, que se resuelve con una limpieza.</p>
        <p>En Team Celular la limpieza con microscopio cuesta de {formatArsPrice(CHARGING_PORT_CLEANING_PRICE.from)} a {formatArsPrice(CHARGING_PORT_CLEANING_PRICE.to)}. Si el conector está gastado, el <Link href="/reparaciones/cambio-pin-carga-caba">cambio de pin de carga</Link> va de {formatArsPrice(CHARGING_PORT_PRICE.from)} a {formatArsPrice(CHARGING_PORT_PRICE.to)} según el modelo. La <Link href="/guias/pin-de-carga-suelto-solucion">guía del pin de carga</Link> ayuda a distinguir un caso del otro.</p>
        <p>Con un accesorio enchufado al puerto, un iPhone baja la carga inalámbrica a 7,5 W. Si notás que carga lento sobre la base, desconectá lo que tenga puesto.</p>
      </GuideSection>
    </InfoGuidePage>
  );
}
