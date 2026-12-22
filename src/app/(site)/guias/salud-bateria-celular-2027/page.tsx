import Link from "next/link";
import { BsBatteryCharging, BsBatteryHalf, BsExclamationTriangle, BsLightningCharge } from "react-icons/bs";
import InfoGuidePage, { DataBand, GuideSection, ShopNote } from "@/components/seo/InfoGuidePage";
import BandTable from "@/components/guides/BandTable";
import ChoiceAdvisor, { type AdvisorOption } from "@/components/guides/ChoiceAdvisor";
import { IconSteps } from "@/components/guides/GuideVisuals";
import { INFO_GUIDES, infoGuide, infoGuideMetadata } from "@/lib/infoGuides";
import { BATTERY_PRICE_FLOOR, formatArsPrice } from "@/lib/repairPrices";
import { WORKSHOP_PERIOD } from "@/lib/workshopStats";

const guide = infoGuide("saludBateria");

export const metadata = infoGuideMetadata(guide);

const BRANDS: AdvisorOption[] = [
  { label: "iPhone", heading: "Configuración > Batería > Condición de la batería", body: "Muestra la capacidad máxima en porcentaje. En el iPhone 11 a 14 la pantalla se llama Condición y recarga de la batería. Desde el iPhone 15 con iOS 17.4 también muestra el número de ciclos y avisa si conviene reemplazarla." },
  { label: "Samsung", heading: "Samsung Members > Asistencia > Diagnóstico del teléfono", body: "Tocá Comenzar y después Estado de la batería. El resultado es Normal, Débil o Malo, sin porcentaje. Con Malo, Samsung recomienda llevarlo a revisar." },
  { label: "Google Pixel", heading: "Ajustes > Batería > Estado de la batería", body: "Solo en el Pixel 8a y posteriores. Dice Normal o Reducida, y Reducida significa menos del 80 % de la capacidad original. Del Pixel 6a al 8 Pro no hay pantalla de estado." },
  { label: "Xiaomi o Motorola", heading: "Depende del modelo y la versión", body: "Xiaomi muestra la condición en porcentaje desde HyperOS 2.0, según Xataka Android. En Motorola, la app Device Help tiene una prueba de hardware que revisa la batería. No encontramos una ruta oficial que sirva para todos los modelos." },
];

const faq = [
  { question: "¿Con qué porcentaje de salud conviene cambiar la batería?", answer: "Google recomienda cambiarla cuando baja del 80 % o cuando llega a los ciclos que aguanta su modelo. Apple diseña sus baterías para conservar el 80 % a cierta cantidad de ciclos, pero no fija un número para el cambio: desde el iPhone 15 la misma pantalla avisa si se recomienda reemplazarla." },
  { question: "¿Cuántos ciclos aguanta la batería de un iPhone?", answer: "Apple informa el 80 % de la capacidad a los 500 ciclos completos en el iPhone 14 y anteriores, y a los 1000 ciclos en el iPhone 15 y posteriores. En los dos casos dice que es en condiciones ideales." },
  { question: "¿El código *#0228# muestra la salud de la batería en Samsung?", answer: "No hay documentación oficial de Samsung y según Beebom no funciona desde One UI 8. Usá Samsung Members, que es el camino que explica Samsung Argentina." },
  { question: "¿Qué significa que no se puede verificar si la batería es genuina?", answer: "Que el iPhone no reconoce la pieza como batería Apple. Apple aclara que en ese caso los datos de condición pueden no ser precisos. El equipo sigue funcionando." },
  { question: "¿Limitar la carga al 80 % alarga la vida de la batería?", answer: "Es la opción que ofrecen Apple, desde el iPhone 15, y Google, desde el Pixel 6a. Las dos cargan al 100 % cada tanto para calibrar la medición. En iPhone, la carga optimizada solo está disponible con el límite en 100 %." },
];

export default function BatteryHealthGuide() {
  return (
    <InfoGuidePage
      guide={guide}
      eyebrow="Batería · Antes de cambiarla"
      lead={<>
        <p>En iPhone la salud está en Configuración &gt; Batería &gt; Condición de la batería. En un Pixel 8a o posterior, en Ajustes &gt; Batería &gt; Estado de la batería. Samsung la muestra en la app Samsung Members.</p>
        <p>Por debajo del 80 % de capacidad, Google ya recomienda cambiarla.</p>
      </>}
      keyPoints={[
        "Un iPhone 15 o posterior aguanta 1000 ciclos antes de bajar al 80 %; el 14 y anteriores, 500.",
        "Samsung no da porcentaje: Members dice Normal, Débil o Malo.",
        `El cambio de batería arranca en ${formatArsPrice(BATTERY_PRICE_FLOOR)} en Team Celular.`,
      ]}
      toc={[
        { href: "#donde", label: "Dónde se ve" },
        { href: "#ciclos", label: "Ciclos por marca" },
        { href: "#cuando", label: "Cuándo cambiarla" },
        { href: "#cuidar", label: "Cómo cuidarla" },
      ]}
      faq={faq}
      sources={[
        { href: "https://support.apple.com/es-lamr/106348", label: "Apple: condición de la batería y ciclos del iPhone (25 de octubre de 2026)" },
        { href: "https://support.apple.com/es-lamr/101575", label: "Apple: capacidad máxima y mensajes de la batería (17 de junio de 2026)" },
        { href: "https://support.apple.com/es-lamr/108055", label: "Apple: límite de carga y carga optimizada (12 de diciembre de 2025)" },
        { href: "https://www.samsung.com/ar/support/mobile-devices/how-to-check-the-battery-status-on-your-samsung-galaxy-phone/", label: "Samsung Argentina: estado de la batería en Samsung Members (3 de diciembre de 2025)" },
        { href: "https://www.samsung.com/us/support/answer/ANS10013266/", label: "Samsung Estados Unidos: síntomas de una batería gastada" },
        { href: "https://www.androidauthority.com/galaxy-s25-battery-health-data-3519722/", label: "Android Authority: información de la batería en los Galaxy S25 (enero de 2025)" },
        { href: "https://support.google.com/pixelphone/answer/15738128?hl=es", label: "Google: estado de la batería del Pixel y ciclos por modelo" },
        { href: "https://support.google.com/pixelphone/answer/6090612?hl=es-419", label: "Google: optimización de carga del Pixel" },
        { href: "https://www.xatakandroid.com/tutoriales/xiaomi-mejora-informacion-bateria-hyperos-a-iphone", label: "Xataka Android: salud de la batería en HyperOS" },
        { href: "https://www.ifixit.com/Guide/How+to+Test+the+Hardware+on+Your+Motorola+Phone/154941", label: "iFixit: prueba de hardware de Motorola con Device Help" },
        { href: "https://gadgets.beebom.com/guides/samsung-secret-codes-list", label: "Beebom: el código *#0228# en One UI 8 (20 de mayo de 2026)" },
      ]}
      related={[
        { href: "/reparaciones/cambio-bateria-caba", label: "Cambio de batería" },
        { href: "/reparaciones/cambio-bateria-iphone-caba", label: "Cambio de batería de iPhone" },
        { href: INFO_GUIDES.bateria.path, label: "Baterías reemplazables 2027" },
        { href: INFO_GUIDES.sacarBateria.path, label: "Cómo se saca la batería" },
        { href: INFO_GUIDES.cargador.path, label: "Qué cargador comprar" },
        { href: "/guias/reparacion-iphone-buenos-aires#costos-reparacion-iphone", label: "Precios de iPhone por modelo" },
        { href: "/guias/reparacion-samsung-buenos-aires", label: "Reparación de Samsung: precios por modelo" },
      ]}
    >
      <GuideSection id="donde" title="¿Dónde se ve la salud de la batería?">
        <p>Cada marca la pone en un lugar distinto y no todas dan un porcentaje. Elegí la tuya.</p>
        <ChoiceAdvisor title="Salud de la batería según la marca" legend="Marca del celular" name="marca-bateria" options={BRANDS} />
        <p>En los Galaxy S25 con One UI 7 apareció además Ajustes &gt; Batería &gt; Información de la batería, con porcentaje y ciclos, según Android Authority. Samsung no lo documenta para todos los modelos.</p>
      </GuideSection>

      <GuideSection id="ciclos" title="¿Cuántos ciclos aguanta cada batería?">
        <p>Un ciclo es cargar el equipo el equivalente a un 100 %, aunque sea en varias veces. Estos son los números que publica cada fabricante para llegar al 80 % de la capacidad:</p>
        <DataBand label="Datos de Apple y Google · Revisado el 8 de diciembre de 2026" title="Ciclos hasta el 80 % de capacidad">
          <BandTable
            caption="Ciclos de carga por modelo hasta el 80 % de capacidad"
            columns={["Modelo", "Ciclos", "Dónde ver los ciclos"]}
            rows={[
              ["iPhone 14 y anteriores", "500", "No los muestra"],
              ["iPhone 15 y posteriores", "1000", "Condición de la batería, con iOS 17.4 o posterior"],
              ["Pixel 3 a 8 Pro y Fold", "Unos 800", "Sin pantalla de estado hasta el 8a"],
              ["Pixel 8a y posteriores", "Unos 1000", "Ajustes > Batería > Estado de la batería"],
              ["Samsung", "No publica", "Members: Normal, Débil o Malo"],
            ]}
          />
          <p className="text-sm">Apple aclara que sus cifras son en condiciones ideales. Google indica que la capacidad se estima a partir del indicador de carga.</p>
        </DataBand>
      </GuideSection>

      <GuideSection id="cuando" title="¿Cuándo conviene cambiarla?">
        <IconSteps numbered={false} steps={[
          { icon: <BsBatteryHalf />, title: "Menos del 80 % o estado Reducida", text: <p>Es el umbral que usa Google para recomendar el reemplazo. En iPhone 15 o posterior, la pantalla de condición te lo dice directamente.</p> },
          { icon: <BsExclamationTriangle />, title: "Se apaga sola o se descarga rápido", text: <p>Samsung los nombra como síntomas de una batería gastada, sobre todo cuando se apaga con frío aunque marque carga.</p> },
          { icon: <BsBatteryCharging />, title: "Estado Malo en Samsung Members", text: <p>Samsung recomienda revisarla en un servicio técnico.</p> },
        ]} />
        <ShopNote title="Cambio de batería en Team Celular">
          <p>Arranca en {formatArsPrice(BATTERY_PRICE_FLOOR)}. Hicimos 113 cambios de batería {WORKSHOP_PERIOD} y entregamos 59 el mismo día. Mirá precios y plazos en <Link href="/reparaciones/cambio-bateria-caba">cambio de batería</Link>. Si tenés un iPhone, hay precios por modelo en <Link href="/reparaciones/cambio-bateria-iphone-caba">cambio de batería de iPhone</Link>.</p>
        </ShopNote>
      </GuideSection>

      <GuideSection id="cuidar" title="¿Cómo hacés que dure más?" icon={<BsLightningCharge />}>
        <p>Activá el límite de carga si tu equipo lo tiene. En iPhone 15 o posterior está en Configuración &gt; Batería &gt; Recarga &gt; Límite de carga, de 80 a 100 % en pasos de 5. En Pixel 6a o posterior, en Batería &gt; Estado de la batería &gt; Optimización de carga.</p>
        <p>Evitá cargarlo al sol. Apple advierte que cargar con temperatura ambiente alta puede dañar la batería y recomienda sacar ciertas fundas mientras carga. Lo explicamos en <Link href={INFO_GUIDES.calor.path}>por qué se calienta el celular</Link>.</p>
      </GuideSection>
    </InfoGuidePage>
  );
}
