import Link from "next/link";
import InfoGuidePage, { DataBand, GuideSection, ShopNote } from "@/components/seo/InfoGuidePage";
import BandTable from "@/components/guides/BandTable";
import ChoiceAdvisor, { type AdvisorOption } from "@/components/guides/ChoiceAdvisor";
import { IPHONE_NO_WARNING_MESSAGE } from "@/app/(site)/reparaciones/iphone/iphoneModels";
import { BATTERY_WARRANTY_MESSAGE } from "@/lib/copyStandards";
import { INFO_GUIDES, infoGuide, infoGuideMetadata } from "@/lib/infoGuides";
import { BATTERY_PRICE_FLOOR, formatArsPrice } from "@/lib/repairPrices";
import { BRAND_WORKSHOPS } from "@/lib/workshopStats";

const guide = infoGuide("sacarBateria");
const BATTERY_FROM = formatArsPrice(BATTERY_PRICE_FLOOR);

export const metadata = infoGuideMetadata(guide);

// Método de cada modelo según el manual del fabricante o el desarme de iFixit, leídos el 1 de diciembre de 2026.
const METHODS: AdvisorOption[] = [
  { label: "iPhone 15 o anterior, 16 Pro", heading: "Tiras que se estiran", body: "Debajo de la batería hay tiras adhesivas. Se tira de cada una despacio y se enrolla en la pinza, sin levantarla en vertical. Si se cortan todas, el manual de Apple indica no hacer palanca y detener la reparación." },
  { label: "iPhone 16, 17, Air y Duo", heading: "Adhesivo que se suelta con corriente", body: "Es el método de los iPhone 16, 16 Plus, 16e, 17, 17e, Air y Duo. Se conecta una pila de 9 voltios a la lengüeta del adhesivo durante un minuto y medio, y la batería sale sin palanca." },
  { label: "iPhone 17 Pro y 18 Pro", heading: "Tornillos", body: "En los 17 Pro, 17 Pro Max, 18 Pro y 18 Pro Max la batería va sujeta con 13 a 15 tornillos Torx Plus. Se llega a ella sacando la pantalla." },
  { label: "Galaxy S25 y S26 Ultra", heading: "Lengüetas, sin calor", body: "En los Galaxy S25 y S25 Ultra la batería sale tirando de unas lengüetas plásticas con los dedos. En el S26 Ultra viene en una funda adhesiva que se despega a mano. La tapa trasera sí pide calor." },
  { label: "Pixel 9 y 10", heading: "Lengüetas; el Pixel 9 suma calor", body: "El Pixel 10 tiene una sola lengüeta y la batería sale con fuerza pareja, sin calor ni alcohol. El Pixel 9 pide lengüetas, calor y unas gotas de alcohol isopropílico." },
  { label: "Redmi Note 14 y 15", heading: "Adhesivo de fácil despegue", body: "El manual de Xiaomi indica tirar del adhesivo y permite ayudarse con alcohol o con calor. Para la tapa pide unos 70 °C durante uno o dos minutos." },
];

const faq = [
  { question: "¿Con cuántos voltios se despega la batería de un iPhone 16 o 17?", answer: "Con 9 voltios. El manual de Apple indica conectar una pila de 9 V a la lengüeta del adhesivo y sostener la conexión un minuto y medio. También admite una fuente de hasta 30 voltios, que acorta el tiempo." },
  { question: "¿Qué iPhone tienen la batería sujeta con tornillos?", answer: "Los iPhone 17 Pro, 17 Pro Max, 18 Pro y 18 Pro Max. Según el modelo son entre 13 y 15 tornillos Torx Plus, y para llegar a ellos hay que sacar la pantalla." },
  { question: "¿El iPhone avisa si la batería nueva no es original?", answer: `Sí. En el historial de piezas y servicio, la batería figura como «Original», «Usada» o «Desconocido». Con «Desconocido», Apple advierte que la información sobre la condición de la batería puede no ser precisa. ${IPHONE_NO_WARNING_MESSAGE} En el presupuesto aclaramos si el repuesto es original o compatible.` },
  { question: "¿Hay celulares con batería que se saque sin pegamento?", answer: "Pocos. iFixit le dio 10 sobre 10 al Fairphone 6: la batería sale con cuatro tornillos y un conector, en menos de cinco minutos. Samsung Argentina lista el Galaxy XCover7 con batería removible, en su canal para empresas." },
  { question: "¿Cuánto sale cambiar la batería en Team Celular?", answer: `El cambio de batería arranca en ${BATTERY_FROM} y el precio final depende del modelo. ${BATTERY_WARRANTY_MESSAGE}` },
];

export default function BatteryRemovalGuide() {
  return (
    <InfoGuidePage
      guide={guide}
      eyebrow="Batería · Cómo se hace hoy el arreglo"
      lead={<>
        <p>Depende del modelo. En un iPhone 17 la batería se suelta con una pila de 9 voltios. En un iPhone 18 Pro va con tornillos. En un Galaxy S25 sale tirando de unas lengüetas con los dedos.</p>
        <p>El primero con adhesivo eléctrico fue el iPhone 16, en 2024. El cambio coincide con las normas europeas de reparabilidad, que el 18 de febrero de 2027 suman la exigencia sobre baterías.</p>
      </>}
      keyPoints={[
        "iPhone 16, 17, Air y Duo: adhesivo que se suelta con 9 voltios en un minuto y medio.",
        "iPhone 17 Pro y 18 Pro: tornillos en lugar de pegamento.",
        "Galaxy S25 y Pixel 10: lengüetas, sin calor ni alcohol para la batería.",
      ]}
      toc={[
        { href: "#metodo", label: "Método por modelo" },
        { href: "#corriente", label: "El adhesivo eléctrico" },
        { href: "#bateria-nueva", label: "La batería nueva" },
        { href: "#seguridad", label: "Seguridad" },
        { href: "#sin-pegamento", label: "Sin pegamento" },
      ]}
      faq={faq}
      sources={[
        { href: "https://support.apple.com/en-us/120642", label: "Apple: manual de reparación del iPhone 16, batería (5 de junio de 2026)" },
        { href: "https://support.apple.com/en-us/123044", label: "Apple: manual de reparación del iPhone 17, batería (3 de julio de 2026)" },
        { href: "https://support.apple.com/en-us/127398", label: "Apple: manual de reparación del iPhone 18 Pro, batería (18 de septiembre de 2026)" },
        { href: "https://support.apple.com/en-us/104928", label: "Apple: manual de reparación del iPhone 15 Pro Max, batería" },
        { href: "https://support.apple.com/es-lamr/120579", label: "Apple: Asistente de reparación (20 de noviembre de 2026)" },
        { href: "https://support.apple.com/es-lamr/103269", label: "Apple: historial de piezas y servicio del iPhone (25 de octubre de 2026)" },
        { href: "https://www.ifixit.com/News/100352", label: "iFixit: desarme del iPhone 16 y tiempos del adhesivo (22 de septiembre de 2024)" },
        { href: "https://www.ifixit.com/News/108201", label: "iFixit: desarme del Galaxy S25 Ultra (11 de febrero de 2025)" },
        { href: "https://www.ifixit.com/News/116328", label: "iFixit: desarme del Galaxy S26 Ultra (24 de marzo de 2026)" },
        { href: "https://www.ifixit.com/News/111613", label: "iFixit: desarme del Fairphone 6 (3 de julio de 2025)" },
        { href: "https://spare-parts.mi.com/cdn/shop/files/P7E_Redmi_Note_15_ERP.pdf", label: "Xiaomi: manual de reparación del Redmi Note 15" },
        { href: "https://www.samsung.com/ar/business/smartphones/xcover/galaxy-xcover7-sm-g556bzkdlea", label: "Samsung Argentina: Galaxy XCover7" },
      ]}
      related={[
        { href: "/reparaciones/cambio-bateria-caba", label: "Cambio de batería en CABA" },
        { href: INFO_GUIDES.bateria.path, label: "Baterías reemplazables 2027" },
        { href: INFO_GUIDES.huellaPixel.path, label: "Calibrar la huella de un Pixel" },
        { href: "/guias/reparacion-iphone-buenos-aires", label: "Reparación de iPhone en Buenos Aires" },
        { href: "/guias/reparacion-samsung-buenos-aires", label: "Reparación de Samsung: precios por modelo" },
      ]}
    >
      <GuideSection id="metodo" title="¿Qué método usa tu celular?">
        <p>Durante años la batería de un iPhone se sacó tirando de unas tiras adhesivas elásticas. Si se cortan, Apple indica no hacer palanca; iFixit recomienda calor, alcohol isopropílico y paciencia. Los modelos nuevos reemplazan ese paso por corriente, tornillos o lengüetas.</p>
        <ChoiceAdvisor title="Elegí tu celular" legend="Modelo" name="bateria-metodo" options={METHODS} />
        <DataBand label="Manuales de fabricante y desarmes de iFixit · Leídos el 1 de diciembre de 2026" title="Cómo se sujeta la batería en cada modelo">
          <BandTable caption="Método para sacar la batería según el modelo" columns={["Modelo", "Método"]} rows={METHODS.map((method) => [method.label, method.heading])} />
          <p className="text-sm">De Motorola no pudimos leer el procedimiento: sus manuales de servicio piden registro. No lo incluimos.</p>
        </DataBand>
        <p>Qué exige Europa y desde cuándo lo contamos en <Link href={INFO_GUIDES.bateria.path}>baterías que cambia el usuario: qué empieza en 2027</Link>.</p>
      </GuideSection>

      <GuideSection id="corriente" title="¿Cómo funciona el adhesivo que se suelta con corriente?">
        <p>El adhesivo pierde agarre cuando recibe una tensión continua. Apple lo estrenó en el iPhone 16 y hoy lo usa en los 16 Plus, 16e, 17, 17e, Air y en las dos baterías del iPhone Duo. Este es el procedimiento de su manual de reparación:</p>
        <ol className="list-decimal space-y-3 pl-6">
          <li>Se levanta la lengüeta plateada del adhesivo a unos 45 grados, con pinzas antiestáticas.</li>
          <li>Se conecta el clip rojo, el positivo, a esa lengüeta. El negro va al tornillo de masa del parlante inferior.</li>
          <li>Se sostiene la conexión un minuto y medio con una pila de 9 voltios.</li>
          <li>La batería sale sin hacer palanca. Si ofrece resistencia, se repite el paso anterior.</li>
        </ol>
        <p>Si después de repetir sigue sin salir, el manual indica detener la reparación. También avisa que el tiempo puede ser mayor en un equipo con años de uso.</p>
        <p>Apple admite una fuente de hasta 30 voltios y dice que más tensión acorta la espera. iFixit lo midió en el iPhone 16: unos 6 minutos con 5 voltios, 1 minuto con 12 y 5 segundos con 20.</p>
        <p>Los iPhone 17 Pro y 18 Pro fueron por otro lado. La batería va atornillada y se accede sacando la pantalla. iFixit encontró que la celda viene pegada a una bandeja y que las dos piezas se cambian juntas.</p>
      </GuideSection>

      <GuideSection id="bateria-nueva" title="¿Cómo se coloca la batería nueva?">
        <p>En los iPhone con adhesivo eléctrico, primero se limpia el chasis con alcohol, de cinco a diez pasadas. El adhesivo viejo es transparente y no se ve si quedó. La batería nueva trae el suyo ya aplicado, y se asienta con una prensa de rodillo: tres pasadas por lado.</p>
        <p>Después viene el software. El Asistente de reparación de Apple instala los datos de calibración de la pieza. Pide wifi, más de 20 % de batería, la última versión de iOS y un iPhone 12 o posterior. Hasta completarlo, el teléfono muestra el aviso «Finalizar reparación».</p>
        <p>El resultado se ve en el historial de piezas y servicio. La batería figura como «Original», «Usada» o «Desconocido». Con «Desconocido», Apple advierte que la condición de la batería que muestra Configuración &gt; Batería puede no ser precisa.</p>
        <p>En los Pixel el paso equivalente es para la pantalla. Lo explicamos en <Link href={INFO_GUIDES.huellaPixel.path}>cómo calibrar el sensor de huella de un Pixel</Link>.</p>
        <ShopNote title={`Cambio de batería desde ${BATTERY_FROM}`}>
          <p>{BRAND_WORKSHOPS.iphone.notes[0].description} Son órdenes propias, {BRAND_WORKSHOPS.iphone.period}.</p>
          <p>{BATTERY_WARRANTY_MESSAGE} Antes de cambiarla revisamos consumo, carga y los datos de salud que muestre el modelo. Precios por modelo en <Link href="/reparaciones/cambio-bateria-caba">cambio de batería en CABA</Link>.</p>
        </ShopNote>
      </GuideSection>

      <GuideSection id="seguridad" title="¿Qué cuidados pide el fabricante?">
        <p>Apple indica descargar la batería por completo antes de abrir el equipo. Si no se conoce el nivel de carga, pide no empezar. iFixit pone el límite en menos de 25 %.</p>
        <p>La batería no se perfora, no se golpea y no se dobla. Tampoco se trabaja con herramientas que conduzcan electricidad. Una batería hinchada, abollada o doblada no se vuelve a instalar.</p>
        <p>Si tu celular tiene la tapa o la pantalla levantadas, no lo cargues y traelo.</p>
      </GuideSection>

      <GuideSection id="sin-pegamento" title="¿Hay celulares con batería sin pegamento?">
        <p>Muy pocos. iFixit le dio 10 sobre 10 al Fairphone 6: la batería sale con cuatro tornillos y un conector, sin pegamento y en menos de cinco minutos. No encontramos que se venda en Argentina.</p>
        <p>Acá el caso más cercano es el Galaxy XCover7. La ficha de Samsung Argentina lo lista con batería removible de 4.050 mAh, dentro de su línea para empresas.</p>
        <p>Para el resto, las notas de iFixit muestran cuánto falta: 5 sobre 10, provisional, para los Galaxy S25 Ultra y S26 Ultra; 5 para el Pixel 9 y 6 para el Pixel 10.</p>
      </GuideSection>
    </InfoGuidePage>
  );
}
