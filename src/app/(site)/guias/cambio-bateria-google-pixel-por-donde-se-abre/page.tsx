import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { BsArrowLeftRight, BsBatteryHalf, BsClipboardCheck, BsExclamationOctagon, BsFingerprint, BsLayers, BsListCheck, BsPhone, BsPhoneFlip, BsSearch } from "react-icons/bs";
import { SiGoogle } from "react-icons/si";
import InfoGuidePage, { DataBand, GuideSection, ShopNote } from "@/components/seo/InfoGuidePage";
import BandTable from "@/components/guides/BandTable";
import ChoicePanels from "@/components/guides/ChoicePanels";
import OpeningSides from "@/components/guides/OpeningSides";
import { FlowDiagram, IconSteps } from "@/components/guides/GuideVisuals";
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

type Opening = "pantalla" | "tapa" | "ambos";
const SIDE: Record<Opening, { text: string; icon: ReactNode; pill: string; dot: string }> = {
  tapa: { text: "Tapa trasera", icon: <BsPhoneFlip />, pill: "bg-tc-link-soft text-tc-link-ink", dot: "bg-tc-link" },
  pantalla: { text: "Pantalla", icon: <BsPhone />, pill: "bg-tc-warning-soft text-tc-warning-ink", dot: "bg-tc-warning" },
  ambos: { text: "Los dos lados", icon: <BsArrowLeftRight />, pill: "bg-tc-success-soft text-tc-success-ink", dot: "bg-tc-success" },
};

// Tabla de nuestro taller, revisada el 14 de diciembre de 2026 contra los manuales de Google y las guías de iFixit.
const MODELS: { label: string; chip: string; opens: Opening; note: string; status?: { screen: string; back: string } }[] = [
  { label: "Pixel 10a", chip: "10a", opens: "tapa", note: "Se retira la tapa trasera. La pantalla no se toca." },
  { label: "Pixel 10, 10 Pro y 10 Pro XL", chip: "10 · Pro · XL", opens: "tapa", note: "Se retira la tapa trasera. La pantalla no se toca." },
  { label: "Pixel 9a", chip: "9a", opens: "tapa", note: "Se retira la tapa trasera. La pantalla no se toca." },
  { label: "Pixel 9, 9 Pro y 9 Pro XL", chip: "9 · Pro · XL", opens: "tapa", note: "No hace falta sacar la pantalla. La guía de Google retira la tapa trasera y el conjunto de carga inalámbrica, y recién ahí desconecta la batería." },
  { label: "Pixel 8a", chip: "8a", opens: "tapa", note: "Se retira la tapa trasera para llegar a la batería." },
  { label: "Pixel 8 y 8 Pro", chip: "8 · 8 Pro", opens: "pantalla", note: "Se retira la pantalla. Al cerrar se usa adhesivo nuevo." },
  { label: "Pixel 7a", chip: "7a", opens: "tapa", note: "La tapa trasera da acceso directo a la batería." },
  { label: "Pixel 7 y 7 Pro", chip: "7 · 7 Pro", opens: "pantalla", note: "Se retira la pantalla, que va pegada con adhesivo en todo el borde." },
  { label: "Pixel 6, 6 Pro y 6a", chip: "6 · 6 Pro · 6a", opens: "pantalla", note: "Se retira la pantalla y después el blindaje del marco. Hay que cuidar el OLED al cortar el adhesivo." },
  { label: "Pixel 5 y 5a 5G", chip: "5 · 5a", opens: "pantalla", note: "Se retira la pantalla, cuidando el OLED al cortar el adhesivo." },
  { label: "Pixel 4a y 4a 5G", chip: "4a · 4a 5G", opens: "pantalla", note: "Se retira la pantalla. Es frágil y no tiene refuerzo." },
  { label: "Pixel 4 y 4 XL", chip: "4 · 4 XL", opens: "tapa", note: "Se retira el vidrio trasero, cuidando cables y sensores." },
  { label: "Pixel 3a y 3a XL", chip: "3a · 3a XL", opens: "pantalla", note: "Termina en «a», pero no se abre por detrás. Se retira la pantalla." },
  { label: "Pixel 3 y 3 XL", chip: "3 · 3 XL", opens: "tapa", note: "Se retira la tapa trasera, cuidando el flex del lector de huella." },
  { label: "Pixel 2 y 2 XL", chip: "2 · 2 XL", opens: "pantalla", note: "Se retira el panel frontal OLED, trabajando con la menor profundidad posible." },
  { label: "Pixel y Pixel XL", chip: "Pixel · XL", opens: "pantalla", note: "Se retira la pantalla OLED. Su adhesivo es muy fuerte." },
  { label: "Pixel Fold", chip: "Fold", opens: "ambos", note: "Tiene dos baterías. La de la base sale por la tapa trasera. La de la otra mitad, por la pantalla externa.", status: { screen: "Batería de la otra mitad", back: "Batería de la base" } },
  { label: "Pixel 9 Pro Fold y 10 Pro Fold", chip: "9 y 10 Pro Fold", opens: "ambos", note: "Se cambian las dos baterías y se desarman las dos mitades." },
];

// Mismo dato que MODELS, por generación (1 a 10): P = pantalla, T = tapa trasera, - = no existe.
const GENERATIONS = [
  { label: "Modelo base", suffix: "", pattern: "PPTTPPPPTT" },
  { label: "Serie «a»", suffix: "a", pattern: "--PPPPTTTT" },
];

const count = (opens: Opening) => MODELS.filter((model) => model.opens === opens).length;

function SidePill({ opens }: { opens: Opening }) {
  const side = SIDE[opens];
  return <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-0.5 text-sm font-semibold ${side.pill}`}><span aria-hidden>{side.icon}</span>{side.text}</span>;
}

function GenerationMap() {
  return (
    <figure className="rounded-[28px] bg-tc-charcoal p-5 sm:p-7">
      <table className="w-full table-fixed border-separate border-spacing-y-2 text-center text-xs">
        <caption className="sr-only">Por dónde se abre cada generación de Pixel para cambiar la batería, modelo base y serie a</caption>
        <thead>
          <tr>
            <th scope="col" className="w-16 text-left font-normal text-tc-ash sm:w-24">Pixel</th>
            {Array.from({ length: 10 }, (_, index) => <th key={index} scope="col" className="font-semibold text-tc-silk">{index + 1}</th>)}
          </tr>
        </thead>
        <tbody>
          {GENERATIONS.map((row) => (
            <tr key={row.label}>
              <th scope="row" className="text-left font-normal text-tc-ash">{row.label}</th>
              {[...row.pattern].map((code, index) => {
                const name = `Pixel ${index + 1}${row.suffix}`;
                if (code === "-") return <td key={index} className="text-tc-steel"><span aria-hidden>–</span><span className="sr-only">{name}: no existe</span></td>;
                const opens: Opening = code === "T" ? "tapa" : "pantalla";
                return <td key={index}><span aria-hidden className={`mx-auto block h-4 w-4 rounded-full ${SIDE[opens].dot}`} /><span className="sr-only">{name}: {SIDE[opens].text.toLowerCase()}</span></td>;
              })}
            </tr>
          ))}
        </tbody>
      </table>
      <figcaption className="mt-4 flex flex-wrap gap-x-5 gap-y-2 border-t border-tc-graphite pt-4 text-sm text-tc-ash">
        <span className="inline-flex items-center gap-2"><span aria-hidden className={`h-3 w-3 rounded-full ${SIDE.tapa.dot}`} />Tapa trasera</span>
        <span className="inline-flex items-center gap-2"><span aria-hidden className={`h-3 w-3 rounded-full ${SIDE.pantalla.dot}`} />Pantalla</span>
        <span>El modelo base cambia de lado tres veces: en el 3, en el 5 y en el 9. La serie «a», una sola, en el 7a.</span>
      </figcaption>
    </figure>
  );
}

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
      mark={<SiGoogle />}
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
      <GuideSection id="modelo" title="¿Tu Pixel se abre por la pantalla o por la tapa trasera?" icon={<BsPhone />}>
        <ChoicePanels
          title="Elegí tu Pixel"
          legend="Modelo de Pixel"
          name="pixel-apertura"
          options={MODELS.map((model) => ({
            label: model.chip,
            panel: <>
              <OpeningSides
                screen={{ opens: model.opens !== "tapa", label: model.status ? "Pantalla externa" : "Pantalla", status: model.status?.screen }}
                back={{ opens: model.opens !== "pantalla", label: "Tapa trasera", status: model.status?.back }}
              />
              <p className="text-xl font-semibold text-tc-silk">{model.label}: {SIDE[model.opens].text.toLowerCase()}</p>
              <p>{model.note}</p>
            </>,
          }))}
        />
        <DataBand label="Tabla del taller · Revisada el 14 de diciembre de 2026" title="Por dónde se abre cada Pixel para cambiar la batería">
          <ul className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
            <li className="inline-flex items-center gap-2"><SidePill opens="tapa" />{count("tapa")} familias</li>
            <li className="inline-flex items-center gap-2"><SidePill opens="pantalla" />{count("pantalla")} familias</li>
            <li className="inline-flex items-center gap-2"><SidePill opens="ambos" />{count("ambos")} Fold</li>
          </ul>
          <BandTable caption="Por dónde se abre cada modelo de Google Pixel para cambiar la batería" columns={["Modelo", "Se abre por"]} rows={MODELS.map((model) => [model.label, <SidePill key={model.label} opens={model.opens} />])} />
          <p className="text-sm">«Se abre por» indica la primera pieza que se retira en el procedimiento de cambio de batería. De la familia Pixel 11 todavía no tenemos el dato revisado.</p>
        </DataBand>
      </GuideSection>

      <GuideSection id="serie-a" title="¿Todos los Pixel «a» se abren por detrás?" icon={<BsExclamationOctagon />}>
        <p>No. Los 3a, 4a, 4a 5G, 5a y 6a se abren por la pantalla. Los 7a, 8a, 9a y 10a, por la tapa trasera.</p>
        <GenerationMap />
      </GuideSection>

      <GuideSection id="que-cambia" title="¿Qué cambia si el Pixel se abre por la pantalla?" icon={<BsBatteryHalf />}>
        <p>Cambia el riesgo para la pantalla. Despegarla es el paso más delicado del arreglo.</p>
        <FlowDiagram
          arrows={false}
          caption="Los dos caminos para llegar a la batería de un Pixel, según el modelo."
          nodes={[
            { icon: <BsPhone />, title: "Por la pantalla", text: "Se corta el adhesivo del borde y la pantalla puede dañarse. Al cerrar va adhesivo nuevo." },
            { icon: <BsPhoneFlip />, title: "Por la tapa trasera", text: "La pantalla no se toca. El cuidado pasa a la bobina de carga inalámbrica." },
          ]}
        />
        <figure className="space-y-3">
          <Image src="/images/taller/pixel-6-pro-cambio-bateria.webp" alt="Google Pixel 6 Pro abierto en la mesa del taller, con la pantalla levantada y la batería vieja retirada" width={1200} height={1296} sizes="(max-width: 767px) calc(100vw - 32px), 760px" className="h-auto w-full rounded-xl" />
          <figcaption className="text-sm text-tc-ash">Un Pixel 6 Pro en nuestro taller. Para llegar a la batería la pantalla se levanta entera.</figcaption>
        </figure>
        <p>Por eso te avisamos antes de empezar. Si la pantalla se daña y hay que cambiarla, en los Pixel 6 a 8a la huella queda sin funcionar hasta calibrarla. Lo explicamos en <Link href={INFO_GUIDES.huellaPixel.path}>cómo calibrar el sensor de huella de un Pixel</Link>.</p>
        <p>En el Pixel 7a, que se abre por detrás, la guía de iFixit pide no meter la púa más de 5 mm del lado derecho ni más de 2 mm del izquierdo. Así se protege la bobina de carga inalámbrica.</p>
      </GuideSection>

      <GuideSection id="fold" title="¿Cómo se cambia la batería de un Pixel Fold?" icon={<BsArrowLeftRight />}>
        <p>Los Fold tienen dos baterías, una en cada mitad. En el Pixel Fold, la de la base sale por la tapa trasera y la de la otra mitad, por la pantalla externa.</p>
        <p>En el 9 Pro Fold y el 10 Pro Fold se reemplazan las dos en el mismo trabajo, desarmando ambas mitades. La guía de iFixit del 9 Pro Fold también indica cambiarlas juntas.</p>
      </GuideSection>

      <GuideSection id="taller" title="¿Qué revisamos al cambiar la batería de un Pixel?" icon={<BsListCheck />}>
        <p>Seguimos esta lista en cada cambio de batería de un Pixel:</p>
        <IconSteps
          steps={[
            { icon: <BsSearch />, title: "Modelo exacto", text: "Lo confirmamos antes de aplicar calor. Como muestra la tabla, el lado cambia de un modelo al siguiente." },
            { icon: <BsBatteryHalf />, title: "Batería descargada", text: "La descargamos como indica el manual del modelo. Una batería de litio cargada puede prenderse fuego si se daña." },
            { icon: <BsLayers />, title: "Adhesivo del panel que se abre", text: "Preparamos el adhesivo de la pieza que realmente se retira: pantalla o tapa trasera." },
            { icon: <BsFingerprint />, title: "Pruebas antes de cerrar", text: "Pantalla, táctil, cámaras, sensor de proximidad y huella. Para eso te pedimos el PIN del teléfono." },
            { icon: <BsClipboardCheck />, title: "Diagnóstico de Google", text: "Al terminar corremos el diagnóstico de reparación de Google." },
          ]}
        />
        <ShopNote title={`Cambio de batería de Pixel desde ${BATTERY_FROM}`}>
          <p>Va de {BATTERY_FROM} a {formatArsPrice(batteryPrice.to)}, según el modelo. De los {pixel.workshop!.stats[0].value} Pixel que recibimos {pixel.workshop!.period}, {pixel.workshop!.stats[1].value} fueron por batería.</p>
          <p>{BATTERY_WARRANTY_MESSAGE} Antes de cambiarla medimos el consumo. Más datos en <Link href={PIXEL_GUIDE}>reparación de Google Pixel en Buenos Aires</Link>.</p>
        </ShopNote>
      </GuideSection>
    </InfoGuidePage>
  );
}
