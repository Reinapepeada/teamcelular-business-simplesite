import Link from "next/link";
import { BsBatteryHalf, BsEarbuds, BsExclamationOctagon, BsHandIndex, BsPhone, BsPlug } from "react-icons/bs";
import InfoGuidePage, { DataBand, GuideSection, ShopNote } from "@/components/seo/InfoGuidePage";
import BandTable from "@/components/guides/BandTable";
import ChoiceAdvisor, { type AdvisorOption } from "@/components/guides/ChoiceAdvisor";
import { IconSteps } from "@/components/guides/GuideVisuals";
import { REVIEW_COST_MESSAGE } from "@/lib/copyStandards";
import { INFO_GUIDES, infoGuide, infoGuideMetadata } from "@/lib/infoGuides";
import { BATTERY_PRICE_FLOOR, BRAND_REPAIR_PRICES, CHARGING_PORT_PRICE, PLACA_REVISION_PRICE, formatArsPrice } from "@/lib/repairPrices";

const guide = infoGuide("codigos");
const SCREEN_FLOOR = BRAND_REPAIR_PRICES.samsung[0].from;

export const metadata = infoGuideMetadata(guide);

const BRANDS: AdvisorOption[] = [
  { label: "Samsung", heading: "Marcá *#0*# en la app Teléfono de Samsung", body: "Abre el menú de prueba: colores rojo, verde y azul, táctil, sensores, parlante, vibración y cámara. No anda desde la app Teléfono de Google. Si no pasa nada, apagá el Bloqueador automático en Ajustes > Seguridad y privacidad." },
  { label: "Xiaomi, Redmi, POCO", heading: "Marcá *#*#6484#*#* o *#*#64663#*#*", body: "Abre el menú CIT de HyperOS, con una prueba por pieza: táctil, pantalla, micrófonos, sensor de proximidad, cámaras, huella y carga. Cada prueba queda en verde si pasa y en rojo si falla." },
  { label: "Google Pixel", heading: "Marcá *#*#7287#*#* con internet", body: "Abre la herramienta de diagnóstico de Pixel. Viene en el Pixel 3 y posteriores, solo está en inglés y Google la pensó para revisar el equipo antes y después de una reparación." },
  { label: "Motorola", heading: "Usá la app Device Help", body: "No encontramos un código confirmado para los Motorola actuales. La app Device Help, en Diagnóstico del dispositivo > Prueba de hardware, revisa táctil, parlantes, cámaras, sensores y batería." },
  { label: "iPhone", heading: "No hay código: usá el Modo de diagnóstico", body: "Desde el iPhone 14, apagalo, mantené el botón lateral mientras prende y tocá Modo de diagnóstico. Necesita wifi. Prueba audio, pixeles de la pantalla, táctil, Face ID y cámara." },
];

const faq = [
  { question: "¿Cuál es el código para probar la pantalla de un Samsung?", answer: "*#0*#, marcado en la app Teléfono de Samsung. Tocá Red, Green o Blue para ver la pantalla de un solo color y encontrar pixeles muertos, y Touch para dibujar sobre una grilla y ver si el táctil responde en toda la superficie." },
  { question: "¿Cuál es el código para probar el táctil del celular?", answer: "En Samsung, *#0*# y después Touch: pasá el dedo por toda la grilla. En Xiaomi, Redmi y POCO, *#*#6484#*#* y la prueba del táctil. Si una zona no se pinta, el táctil no responde ahí y casi siempre hay que cambiar la pantalla." },
  { question: "¿Por qué no me funciona el código *#0*#?", answer: "Hay tres causas comunes. Lo marcaste en la app Teléfono de Google en vez de la de Samsung, tenés activado el Bloqueador automático o el operador lo bloqueó. Samsung Members hace las mismas pruebas sin código." },
  { question: "¿Cómo veo el IMEI del celular?", answer: "Marcá *#06#. Aparece el número de 15 dígitos que grabó el fabricante. Con ese número podés consultar en ENACOM si el equipo está denunciado antes de comprarlo usado." },
];

export default function DiagnosticCodesGuide() {
  return (
    <InfoGuidePage
      guide={guide}
      eyebrow="Diagnóstico · Antes de pagar un arreglo"
      lead={<>
        <p>En un Samsung, el código de test es *#0*#: abre el menú para probar la pantalla, el táctil, los sensores y el parlante. En un Xiaomi es *#*#6484#*#* y en un Pixel, *#*#7287#*#*.</p>
        <p>El iPhone no tiene código: desde el iPhone 14 trae un Modo de diagnóstico que se abre al prenderlo.</p>
      </>}
      keyPoints={[
        "Los códigos de prueba no borran nada: solo muestran colores, grillas y lecturas de sensores.",
        "Si el código no responde, probá desde la app Teléfono de la marca, no la de Google.",
      ]}
      toc={[
        { href: "#tu-marca", label: "El código de tu marca" },
        { href: "#tabla", label: "Tabla de códigos" },
        { href: "#samsung", label: "Samsung paso a paso" },
        { href: "#que-significa", label: "Si una prueba falla" },
        { href: "#cuidado", label: "Códigos que no conviene marcar" },
      ]}
      faq={faq}
      sources={[
        { href: "https://www.samsung.com/co/support/mobile-devices/what-to-do-if-your-touch-screen-is-not-working-properly/", label: "Samsung Colombia: prueba del táctil con *#0*# (10 de julio de 2026)" },
        { href: "https://www.samsung.com/mx/support/mobile-devices/how-to-use-diagnostics-in-samsung-members-on-your-galaxy-phone/", label: "Samsung México: diagnóstico del teléfono en Samsung Members (14 de noviembre de 2026)" },
        { href: "https://gadgets.beebom.com/guides/samsung-secret-codes-list", label: "Beebom: códigos de Samsung en One UI 6 a 8.5 (20 de mayo de 2026)" },
        { href: "https://support.google.com/pixelphone/answer/14257407?hl=es", label: "Google: herramienta de diagnóstico de Pixel" },
        { href: "https://support.apple.com/es-es/101944", label: "Apple: Modo de diagnóstico del iPhone (25 de septiembre de 2026)" },
        { href: "https://www.xatakandroid.com/tutoriales/asi-puedes-acceder-al-menu-secreto-xiaomi-que-te-dice-tu-movil-hyperos-funciona-como-deberia", label: "Xataka Android: menú de pruebas de Xiaomi en HyperOS" },
        { href: "https://www.mundoxiaomi.com/trucos/menu-oculto-hyperos-que-me-ha-salvado-movil-par-veces-como-se-accede-a-esta-itv-escondida", label: "MundoXiaomi: pruebas del menú CIT (15 de abril de 2026)" },
        { href: "https://ximitimes.com/discover-hidden-hyperos-features-with-these-dialer-codes-84916/", label: "Ximitimes: códigos del marcador en HyperOS (6 de febrero de 2026)" },
        { href: "https://www.ifixit.com/Guide/How+to+Test+the+Hardware+on+Your+Motorola+Phone/154941", label: "iFixit: prueba de hardware en Motorola con Device Help" },
        { href: "https://www.androidauthority.com/android-canary-hidden-phone-menu-tabs-3577363/", label: "Android Authority: el menú *#*#4636#*#* (14 de julio de 2025)" },
        { href: "https://www.argentina.gob.ar/node/103386", label: "Argentina.gob.ar: qué es el IMEI y cómo consultarlo" },
      ]}
      related={[
        { href: "/reparaciones/cambio-pantalla-caba", label: "Cambio de pantalla" },
        { href: "/reparaciones/reparacion-audio-celular-caba", label: "Reparación de audio" },
        { href: "/reparaciones/cambio-pin-carga-caba", label: "Cambio de pin de carga" },
        { href: "/guias/pantalla-con-lineas-causas-reparacion", label: "Pantalla con líneas: causas" },
        { href: INFO_GUIDES.comprarUsado.path, label: "Comprar un celular usado" },
        { href: "/guias/reparacion-samsung-buenos-aires", label: "Reparación de Samsung: precios por modelo" },
        { href: "/guias/reparacion-xiaomi-buenos-aires", label: "Reparación de Xiaomi: precios por modelo" },
        { href: "/guias/reparacion-motorola-buenos-aires", label: "Reparación de Motorola: precios por modelo" },
      ]}
    >
      <GuideSection id="tu-marca" title="¿Qué código va en tu celular?">
        <p>Se marcan en la app Teléfono, como un número, y el menú se abre solo. Elegí tu marca.</p>
        <ChoiceAdvisor title="Código de prueba según la marca" legend="Marca del celular" name="marca-codigo" options={BRANDS} />
      </GuideSection>

      <GuideSection id="tabla" title="¿Qué prueba cada código?">
        <DataBand label="Revisado el 8 de diciembre de 2026" title="Códigos de prueba por marca">
          <BandTable
            caption="Códigos de diagnóstico por marca"
            columns={["Marca", "Código", "Qué prueba", "Ojo con"]}
            rows={[
              ["Todas", "*#06#", "Muestra el IMEI", "Nada: solo lo muestra"],
              ["Samsung", "*#0*#", "Colores, táctil, sensores, parlante, vibración, cámara", "Solo desde la app Teléfono de Samsung"],
              ["Samsung", "*#0228#", "Estado de la batería", "No anda desde One UI 8"],
              ["Xiaomi, Redmi, POCO", "*#*#6484#*#*", "Menú CIT, una prueba por pieza", "No cambies ajustes adentro"],
              ["Google Pixel", "*#*#7287#*#*", "Diagnóstico antes y después de reparar", "Pide internet y está en inglés"],
              ["Varias Android", "*#*#4636#*#*", "Señal, red y datos del equipo", "No toques los interruptores de radio"],
              ["Motorola", "Sin código confirmado", "App Device Help", "—"],
              ["iPhone 14 o posterior", "Sin código", "Modo de diagnóstico al prender", "Necesita wifi"],
            ]}
          />
        </DataBand>
        <p>Si en Xiaomi no responde ningún código, hay otro camino: Ajustes &gt; Sobre el teléfono &gt; Información detallada y especificaciones, y tocá varias veces Versión del kernel.</p>
      </GuideSection>

      <GuideSection id="samsung" title="¿Cómo se prueba la pantalla de un Samsung?">
        <p>Así lo explica Samsung para revisar el táctil:</p>
        <IconSteps steps={[
          { icon: <BsPhone />, title: "Abrí la app Teléfono de Samsung", text: <p>La de Google no abre el menú. Marcá *#0*#.</p> },
          { icon: <BsHandIndex />, title: "Tocá Touch", text: <p>Pasá el dedo por todos los cuadros de la grilla y por la cruz. Un cuadro que no se pinta marca una zona del táctil que no responde.</p> },
          { icon: <BsPhone />, title: "Tocá Red, Green y Blue", text: <p>La pantalla se pinta de un color. Un punto negro o de otro color es un pixel muerto o una mancha del panel. Después probá Speaker: si no suena acá, no es una app ni el volumen.</p> },
        ]} />
        <p>Si el código no hace nada, revisá que esté apagado el Bloqueador automático, en Ajustes &gt; Seguridad y privacidad. Samsung Members tiene las mismas pruebas sin código: Asistencia &gt; Diagnóstico del teléfono &gt; Comenzar. Pide una cuenta Samsung verificada.</p>
      </GuideSection>

      <GuideSection id="que-significa" title="¿Qué hacer si una prueba falla?">
        <p>Una prueba en rojo dice qué pieza falla, no siempre por qué. Estas son las que más se relacionan con un arreglo:</p>
        <IconSteps numbered={false} steps={[
          { icon: <BsHandIndex />, title: "Táctil con zonas muertas o colores con manchas", text: <p>Casi siempre es la pantalla. En un Galaxy A el <Link href="/reparaciones/cambio-pantalla-caba">cambio de pantalla</Link> arranca en {formatArsPrice(SCREEN_FLOOR)}.</p> },
          { icon: <BsEarbuds />, title: "Parlante o micrófono sin sonido", text: <p>Puede ser suciedad en la rejilla, el parlante o el flex que lo conecta. Lo vemos en <Link href="/reparaciones/reparacion-audio-celular-caba">reparación de audio</Link>.</p> },
          { icon: <BsPlug />, title: "Carga que falla en la prueba", text: <p>Probá antes con otro cable. Si sigue, el <Link href="/reparaciones/cambio-pin-carga-caba">pin de carga</Link> cuesta de {formatArsPrice(CHARGING_PORT_PRICE.from)} a {formatArsPrice(CHARGING_PORT_PRICE.to)} según el modelo.</p> },
          { icon: <BsBatteryHalf />, title: "Batería con estado malo", text: <p>El <Link href="/reparaciones/cambio-bateria-caba">cambio de batería</Link> arranca en {formatArsPrice(BATTERY_PRICE_FLOOR)}.</p> },
        ]} />
        <ShopNote title="Traé la captura de la prueba">
          <p>Si sacás una foto del resultado, nos ahorra parte del diagnóstico. {REVIEW_COST_MESSAGE}</p>
          <p>El menú no mide consumos ni cortos en la placa, que se ven con instrumentos. La <Link href="/reparaciones/reparacion-placa-caba">revisión de placa</Link> cuesta {formatArsPrice(PLACA_REVISION_PRICE)}, se cobra aunque no se repare y se descuenta si se repara.</p>
        </ShopNote>
      </GuideSection>

      <GuideSection id="cuidado" title="¿Qué códigos no conviene marcar?" icon={<BsExclamationOctagon />}>
        <p>En internet circulan listas con códigos de reseteo. El más conocido es *2767*3855#: en Samsung viejos borraba el equipo sin pedir confirmación. Según Beebom está desactivado en la mayoría de las versiones de One UI 7 y 8, pero no hay motivo para probarlo.</p>
        <p>Dentro de *#*#4636#*#* y del menú CIT de Xiaomi hay interruptores de red y ajustes. Mirá las lecturas y no cambies nada: un ajuste de radio mal puesto puede dejarte sin señal hasta que lo vuelvas atrás.</p>
      </GuideSection>
    </InfoGuidePage>
  );
}
