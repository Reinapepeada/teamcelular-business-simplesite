import Image from "next/image";
import Link from "next/link";
import { BsBatteryHalf, BsExclamationOctagon, BsListCheck, BsPhone } from "react-icons/bs";
import InfoGuidePage, { DataBand, GuideSection, ShopNote } from "@/components/seo/InfoGuidePage";
import BandTable from "@/components/guides/BandTable";
import ChoiceAdvisor from "@/components/guides/ChoiceAdvisor";
import { getBrandGuideConfig } from "@/app/(site)/guias/brandGuideConfigs";
import { BATTERY_WARRANTY_MESSAGE } from "@/lib/copyStandards";
import { INFO_GUIDES, infoGuide, infoGuideMetadata } from "@/lib/infoGuides";
import { formatArsPrice } from "@/lib/repairPrices";

const guide = infoGuide("aperturaPixel");
const PIXEL_GUIDE = "/guias/reparacion-google-pixel-buenos-aires";
const pixel = getBrandGuideConfig("reparacion-google-pixel-buenos-aires");
const batteryPrice = pixel.repairPrices!.find((price) => price.name === "Cambio de bateria")!;
const BATTERY_FROM = formatArsPrice(batteryPrice.from);

export const metadata = infoGuideMetadata(guide);

const SCREEN = "Pantalla";
const BACK = "Tapa trasera";

// Tabla de nuestro taller, revisada el 14 de diciembre de 2026 contra los manuales de Google y las guías de iFixit.
const MODELS = [
  { label: "Pixel 10a", side: BACK, note: "Se retira la tapa trasera. La pantalla no se toca." },
  { label: "Pixel 10, 10 Pro y 10 Pro XL", side: BACK, note: "Se retira la tapa trasera. La pantalla no se toca." },
  { label: "Pixel 9a", side: BACK, note: "Se retira la tapa trasera. La pantalla no se toca." },
  { label: "Pixel 9, 9 Pro y 9 Pro XL", side: BACK, note: "No hace falta sacar la pantalla. La guía de Google retira la tapa trasera y el conjunto de carga inalámbrica, y recién ahí desconecta la batería." },
  { label: "Pixel 8a", side: BACK, note: "Se retira la tapa trasera para llegar a la batería." },
  { label: "Pixel 8 y 8 Pro", side: SCREEN, note: "Se retira la pantalla. Al cerrar se usa adhesivo nuevo." },
  { label: "Pixel 7a", side: BACK, note: "La tapa trasera da acceso directo a la batería." },
  { label: "Pixel 7 y 7 Pro", side: SCREEN, note: "Se retira la pantalla, que va pegada con adhesivo en todo el borde." },
  { label: "Pixel 6, 6 Pro y 6a", side: SCREEN, note: "Se retira la pantalla y después el blindaje del marco. Hay que cuidar el OLED al cortar el adhesivo." },
  { label: "Pixel 5 y 5a 5G", side: SCREEN, note: "Se retira la pantalla, cuidando el OLED al cortar el adhesivo." },
  { label: "Pixel 4a y 4a 5G", side: SCREEN, note: "Se retira la pantalla. Es frágil y no tiene refuerzo." },
  { label: "Pixel 4 y 4 XL", side: BACK, note: "Se retira el vidrio trasero, cuidando cables y sensores." },
  { label: "Pixel 3a y 3a XL", side: SCREEN, note: "Termina en «a», pero no se abre por detrás. Se retira la pantalla." },
  { label: "Pixel 3 y 3 XL", side: BACK, note: "Se retira la tapa trasera, cuidando el flex del lector de huella." },
  { label: "Pixel 2 y 2 XL", side: SCREEN, note: "Se retira el panel frontal OLED, trabajando con la menor profundidad posible." },
  { label: "Pixel y Pixel XL", side: SCREEN, note: "Se retira la pantalla OLED. Su adhesivo es muy fuerte." },
  { label: "Pixel Fold", side: "Según la batería", note: "Tiene dos. La de la base sale por la tapa trasera. La de la otra mitad, por la pantalla externa." },
  { label: "Pixel 9 Pro Fold y 10 Pro Fold", side: "Los dos lados", note: "Se cambian las dos baterías y se desarman las dos mitades." },
];

const faq = [
  { question: "¿Se puede romper la pantalla al cambiar la batería de un Pixel?", answer: "En los modelos que se abren por la pantalla, puede pasar al despegarla. Te lo avisamos antes de empezar. En los que se abren por la tapa trasera, como el 7a, el 8a, el 9 y el 10, la pantalla no se toca." },
  { question: "¿El Pixel 9 se abre por la pantalla para cambiar la batería?", answer: "No. Los Pixel 9, 9 Pro y 9 Pro XL se abren por la tapa trasera. iFixit lo describe como un diseño que se abre desde atrás para no tener que sacar la pantalla." },
  { question: "¿Cuántas baterías tiene un Pixel Fold?", answer: "Dos, una en cada mitad. En el 9 Pro Fold y el 10 Pro Fold se cambian las dos en el mismo trabajo." },
  { question: "¿Cuánto sale cambiar la batería de un Pixel en Team Celular?", answer: `Va de ${BATTERY_FROM} a ${formatArsPrice(batteryPrice.to)}, según el modelo. ${BATTERY_WARRANTY_MESSAGE}` },
];

export default function PixelBatteryOpeningGuide() {
  return (
    <InfoGuidePage
      guide={guide}
      eyebrow="Google Pixel · Cambio de batería"
      lead={<>
        <p>Depende del modelo, y la letra «a» no alcanza para saberlo. Los Pixel 3, 4, 7a, 8a, 9, 9a, 10 y 10a se abren por la tapa trasera. El resto se abre por la pantalla, y los Fold, por los dos lados.</p>
        <p>La tabla es de nuestro taller. La revisamos modelo por modelo el 14 de diciembre de 2026, con los manuales de reparación de Google y las guías de iFixit.</p>
      </>}
      keyPoints={[
        "Por la tapa trasera: Pixel 3, 4, 7a, 8a, 9, 9a, 10 y 10a, con sus versiones Pro y XL.",
        "Por la pantalla: el Pixel original y los 2, 3a, 4a, 5, 5a, 6, 6a, 7 y 8.",
        "9 Pro Fold y 10 Pro Fold: se cambian las dos baterías y se abren los dos lados.",
      ]}
      toc={[
        { href: "#modelo", label: "Tu modelo" },
        { href: "#serie-a", label: "La serie a" },
        { href: "#que-cambia", label: "Qué cambia" },
        { href: "#fold", label: "Los Fold" },
        { href: "#taller", label: "En el taller" },
      ]}
      faq={faq}
      sources={[
        { href: "https://support.google.com/product-documentation/answer/14725410", label: "Google: manuales de reparación de los teléfonos Pixel" },
        { href: "https://www.ifixit.com/Wiki/Google_Pixel_Battery_Replacement", label: "iFixit: cambio de batería de Google Pixel, costos y consideraciones" },
        { href: "https://www.ifixit.com/Guide/Google+Pixel+9+Battery+Replacement/175889", label: "iFixit: cambio de batería del Pixel 9" },
        { href: "https://www.ifixit.com/Guide/google-pixel-9a-battery-replacement/184850", label: "iFixit: cambio de batería del Pixel 9a" },
        { href: "https://www.ifixit.com/Guide/Google+Pixel+7a+Battery+Replacement/161598", label: "iFixit: cambio de batería del Pixel 7a" },
        { href: "https://www.ifixit.com/Guide/Google+Pixel+9+Pro+Fold+Flip+and+Base+Battery+Replacement/176923", label: "iFixit: cambio de las dos baterías del Pixel 9 Pro Fold" },
        { href: "https://www.ifixit.com/Guide/Google+Pixel+Battery+Replacement/89128", label: "iFixit: cambio de batería del Pixel original" },
      ]}
      related={[
        { href: PIXEL_GUIDE, label: "Reparación de Google Pixel en Buenos Aires" },
        { href: "/reparaciones/cambio-bateria-caba", label: "Cambio de batería en CABA" },
        { href: INFO_GUIDES.huellaPixel.path, label: "Calibrar la huella de un Pixel" },
        { href: INFO_GUIDES.sacarBateria.path, label: "Cómo se saca hoy la batería" },
      ]}
    >
      <GuideSection id="modelo" title="¿Por dónde se abre tu Pixel?" icon={<BsPhone />}>
        <ChoiceAdvisor title="Elegí tu Pixel" legend="Modelo" name="pixel-apertura" options={MODELS.map((model) => ({ label: model.label, heading: model.side, body: model.note }))} />
        <DataBand label="Tabla del taller · Revisada el 14 de diciembre de 2026" title="Por dónde se abre cada Pixel para cambiar la batería">
          <BandTable
            caption="Por dónde se abre cada modelo de Google Pixel para cambiar la batería"
            columns={["Modelo", "Se abre por"]}
            rows={MODELS.map((model) => [model.label, model.side])}
          />
          <p className="text-sm">«Se abre por» indica la primera pieza que se retira en el procedimiento de cambio de batería. De la familia Pixel 11 todavía no tenemos el dato revisado.</p>
        </DataBand>
      </GuideSection>

      <GuideSection id="serie-a" title="¿Todos los Pixel «a» se abren por detrás?" icon={<BsExclamationOctagon />}>
        <p>No. Los 3a, 4a, 4a 5G, 5a y 6a se abren por la pantalla. Los 7a, 8a, 9a y 10a, por la tapa trasera.</p>
        <p>Con los modelos sin «a» pasa algo parecido. Los Pixel 3 y 4 se abren por detrás, los 5 a 8 por la pantalla y los 9 y 10 otra vez por detrás. Antes de abrir confirmamos el modelo exacto, que figura en la caja y en la configuración del teléfono.</p>
      </GuideSection>

      <GuideSection id="que-cambia" title="¿Qué cambia si se abre por la pantalla?" icon={<BsBatteryHalf />}>
        <figure className="space-y-3">
          <Image src="/images/taller/pixel-6-pro-cambio-bateria.webp" alt="Google Pixel 6 Pro abierto en la mesa del taller, con la pantalla levantada y la batería vieja retirada" width={1200} height={1296} sizes="(max-width: 767px) calc(100vw - 32px), 760px" className="h-auto w-full rounded-xl" />
          <figcaption className="text-sm text-tc-ash">Un Pixel 6 Pro en nuestro taller. Para llegar a la batería la pantalla se levanta entera.</figcaption>
        </figure>
        <p>La pantalla se despega cortando el adhesivo del borde, y en ese paso puede dañarse. Por eso te avisamos antes de empezar. Al cerrar va adhesivo nuevo.</p>
        <p>Si la pantalla se daña y hay que cambiarla, en los Pixel 6 a 8a la huella queda sin funcionar hasta calibrarla. Lo explicamos en <Link href={INFO_GUIDES.huellaPixel.path}>cómo calibrar el sensor de huella de un Pixel</Link>.</p>
        <p>Por la tapa trasera la pantalla no se toca, pero hay otros cuidados. En el Pixel 7a, la guía de iFixit pide no meter la púa más de 5 mm del lado derecho ni más de 2 mm del izquierdo, para no dañar la bobina de carga inalámbrica.</p>
      </GuideSection>

      <GuideSection id="fold" title="¿Cómo se cambia la batería de un Pixel Fold?" icon={<BsPhone />}>
        <p>Los Fold tienen dos baterías, una en cada mitad. En el Pixel Fold, la de la base sale por la tapa trasera y la de la otra mitad, por la pantalla externa.</p>
        <p>En el 9 Pro Fold y el 10 Pro Fold se reemplazan las dos en el mismo trabajo, desarmando ambas mitades. La guía de iFixit del 9 Pro Fold también indica cambiarlas juntas.</p>
      </GuideSection>

      <GuideSection id="taller" title="¿Qué revisamos en el taller?" icon={<BsListCheck />}>
        <p>Esta es la lista que seguimos en cada cambio de batería de un Pixel:</p>
        <ol className="list-decimal space-y-3 pl-6">
          <li>Confirmamos el modelo exacto antes de aplicar calor.</li>
          <li>Descargamos la batería como indica el manual del modelo.</li>
          <li>Preparamos el adhesivo del panel que realmente se abre.</li>
          <li>Antes de sellar probamos la pantalla, el táctil, las cámaras, el sensor de proximidad y la huella.</li>
          <li>Al terminar corremos el diagnóstico de reparación de Google.</li>
        </ol>
        <p>Para probar todas las funciones te pedimos el PIN del teléfono.</p>
        <ShopNote title={`Cambio de batería de Pixel desde ${BATTERY_FROM}`}>
          <p>Va de {BATTERY_FROM} a {formatArsPrice(batteryPrice.to)}, según el modelo. De los {pixel.workshop!.stats[0].value} Pixel que recibimos {pixel.workshop!.period}, {pixel.workshop!.stats[1].value} fueron por batería.</p>
          <p>{BATTERY_WARRANTY_MESSAGE} Antes de cambiarla medimos el consumo. Más datos en <Link href={PIXEL_GUIDE}>reparación de Google Pixel en Buenos Aires</Link>.</p>
        </ShopNote>
      </GuideSection>
    </InfoGuidePage>
  );
}
