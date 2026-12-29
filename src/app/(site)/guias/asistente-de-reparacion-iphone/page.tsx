import Link from "next/link";
import { BsArrowRepeat, BsBatteryHalf, BsCamera, BsCheck2Circle, BsCloudArrowDown, BsGear, BsListCheck, BsLock, BsPersonBoundingBox, BsPhone, BsSearch, BsTags, BsTools, BsWifi } from "react-icons/bs";
import InfoGuidePage, { DataBand, GuideSection, ShopNote } from "@/components/seo/InfoGuidePage";
import BandTable from "@/components/guides/BandTable";
import { FlowDiagram, IconSteps } from "@/components/guides/GuideVisuals";
import { IPHONE_NO_WARNING_MESSAGE } from "@/app/(site)/reparaciones/iphone/iphoneModels";
import { IPHONE_PARTS_WARRANTY_MESSAGE } from "@/lib/copyStandards";
import { infoGuide, infoGuideMetadata } from "@/lib/infoGuides";
import { POPULAR_REPAIR_PRICES, formatArsPrice } from "@/lib/repairPrices";
import { BRAND_WORKSHOPS } from "@/lib/workshopStats";

const guide = infoGuide("asistenteIphone");
const APPLE = "https://support.apple.com/es-lamr";
const HISTORY_PATH = "Configuración > General > Información";
const [iphoneScreen, iphoneBattery] = POPULAR_REPAIR_PRICES;

export const metadata = infoGuideMetadata(guide);

const faq = [
  { question: "¿Por qué mi iPhone dice «Finalizar reparación»?", answer: "Porque se cambió una pieza y todavía no se corrió el Asistente de reparación, que instala sus datos de calibración. El aviso aparece en el historial de piezas y servicio y se va al completar ese paso, si la pieza es original." },
  { question: "¿Qué significa «Desconocida» en una pieza del iPhone?", answer: `Que la pieza no es original, no está verificada ni vinculada, no funciona como se espera o fue modificada. El Asistente de reparación no la convierte en original: la etiqueta queda. Apple avisa que puede afectar el valor de canje. ${IPHONE_NO_WARNING_MESSAGE} En el presupuesto aclaramos si el repuesto es original o compatible.` },
  { question: "¿Sirve una pantalla o una batería sacada de otro iPhone?", answer: "Sí, si es original y del mismo modelo. Desde iOS 18 los iPhone 15 y posteriores la configuran y la muestran como «Usada». Si el iPhone de origen quedó con el bloqueo de activación, la pieza no se puede terminar de configurar." },
  { question: "¿En qué iPhone funciona el Asistente de reparación?", answer: "En iPhone 12 y posteriores, con la última versión de iOS, wifi y más de 20 % de batería. Los modelos anteriores muestran menos piezas en el historial: el iPhone 11, batería y pantalla; los XR, XS y SE, solo la batería." },
  { question: "¿Cuánto sale cambiar la pantalla o la batería de un iPhone en Team Celular?", answer: `El cambio de pantalla de iPhone 11 a 17 va de ${formatArsPrice(iphoneScreen.from)} a ${formatArsPrice(iphoneScreen.to)}, y el de batería de iPhone 11 a 16, de ${formatArsPrice(iphoneBattery.from)} a ${formatArsPrice(iphoneBattery.to)}, en efectivo. ${IPHONE_PARTS_WARRANTY_MESSAGE}` },
];

export default function IphoneRepairAssistantGuide() {
  return (
    <InfoGuidePage
      guide={guide}
      eyebrow="iPhone · Después de cambiar una pieza"
      lead={<>
        <p>Después de cambiar la pantalla, la batería o una cámara, un iPhone 12 o posterior muestra el aviso «Finalizar reparación». El Asistente de reparación instala los datos de calibración de la pieza nueva desde el mismo teléfono.</p>
        <p>Con una pieza original el aviso se va. Con una que no lo es, queda la etiqueta «Desconocida». {IPHONE_NO_WARNING_MESSAGE}</p>
      </>}
      keyPoints={[
        "Funciona en iPhone 12 y posteriores, con wifi y más de 20 % de batería.",
        "Desde iOS 18, una pieza original sacada de otro iPhone 15 o posterior figura como «Usada».",
        "Una pieza con el bloqueo de activación de otra cuenta no se puede terminar de configurar.",
      ]}
      toc={[
        { href: "#que-hace", label: "Qué hace" },
        { href: "#pasos", label: "Paso a paso" },
        { href: "#etiquetas", label: "Las etiquetas" },
        { href: "#que-cambia", label: "Qué cambia en el uso" },
        { href: "#bloqueo", label: "Piezas bloqueadas" },
      ]}
      faq={faq}
      links={[
        { href: `${APPLE}/120579`, label: "Apple: usar el Asistente de reparación", note: "Requisitos y pasos oficiales." },
        { href: `${APPLE}/102658`, label: "Apple: historial de piezas y servicio", note: "Qué piezas muestra cada modelo de iPhone." },
        { href: `${APPLE}/120610`, label: "Apple: si una pieza está bloqueada en otra cuenta", note: "Qué puede hacer el dueño anterior." },
        { href: `${APPLE}/101944`, label: "Apple: modo de diagnóstico del iPhone", note: "Pruebas de pantalla, audio, cámara y Face ID en iPhone 14 y posteriores." },
        { href: "https://www.icloud.com/find", label: "iCloud: Encontrar", note: "Donde el dueño anterior elimina un equipo de su cuenta." },
      ]}
      sources={[
        { href: `${APPLE}/120579`, label: "Apple: Asistente de reparación (20 de noviembre de 2026)" },
        { href: `${APPLE}/102658`, label: "Apple: historial de piezas y servicio (25 de octubre de 2026)" },
        { href: `${APPLE}/103256`, label: "Apple: pantallas originales de iPhone (25 de octubre de 2026)" },
        { href: `${APPLE}/103269`, label: "Apple: baterías originales de iPhone (25 de octubre de 2026)" },
        { href: `${APPLE}/103259`, label: "Apple: cámaras originales de iPhone (24 de octubre de 2026)" },
        { href: `${APPLE}/120567`, label: "Apple: cámara frontal y Face ID después de una reparación (14 de enero de 2026)" },
        { href: `${APPLE}/120610`, label: "Apple: piezas bloqueadas en la cuenta de otra persona (4 de mayo de 2026)" },
        { href: "https://www.apple.com/newsroom/2024/04/apple-to-expand-repair-options-with-support-for-used-genuine-parts/", label: "Apple Newsroom: soporte para piezas originales usadas (11 de abril de 2024)" },
      ]}
      related={[
        { href: "/guias/reparacion-iphone-buenos-aires", label: "Reparación de iPhone en Buenos Aires" },
        { href: "/guias/reparacion-pantalla-celular#comparar-pantallas", label: "Pantalla original, OLED o InCell" },
        { href: "/reparaciones/cambio-bateria-iphone-caba", label: "Cambio de batería de iPhone" },
        { href: "/guias/face-id-touch-id-no-funciona", label: "Face ID o Touch ID no funciona" },
      ]}
    >
      <GuideSection id="que-hace" title="¿Qué hace el Asistente de reparación?" icon={<BsTools />}>
        <p>Instala los datos de calibración que necesita la pieza nueva. Apple anunció en abril de 2024 que esa calibración, para piezas originales nuevas o usadas, pasaba a hacerse en el propio equipo.</p>
        <FlowDiagram
          nodes={[
            { icon: <BsPhone />, title: "Pieza instalada", text: "Pantalla, batería o cámara ya colocada" },
            { icon: <BsArrowRepeat />, title: "Asistente de reparación", text: "Descarga e instala la calibración" },
            { icon: <BsListCheck />, title: "Historial de piezas", text: "Muestra la etiqueta de cada pieza" },
          ]}
          caption="Esquema del proceso. Es un dibujo, no una captura del iPhone."
        />
      </GuideSection>

      <GuideSection id="pasos" title="¿Cómo se usa, paso a paso?" icon={<BsListCheck />}>
        <IconSteps steps={[
          { icon: <BsCloudArrowDown />, title: "Actualizá iOS", text: <p>Apple pide la última versión disponible para el modelo.</p> },
          { icon: <BsWifi />, title: "Conectalo a wifi, con más de 20 % de batería", text: <p>No sirve una red que pida iniciar sesión en una página, como la de un hotel.</p> },
          { icon: <BsGear />, title: "Abrí el historial", text: <p>Está en {HISTORY_PATH}, bajo «Historial de piezas y servicio».</p> },
          { icon: <BsArrowRepeat />, title: "Reiniciá para completar la reparación", text: <p>Según la página de soporte de Apple, ahí aparece la opción para reiniciar y completar la reparación. Tocala y seguí las indicaciones.</p> },
          { icon: <BsCheck2Circle />, title: "Revisá la etiqueta", text: <p>La pieza tiene que figurar como «Original» o «Usada».</p> },
        ]} />
        <p>Si falla, Apple indica revisar el wifi, la batería y la versión de iOS, y reiniciar. Si sigue igual, hay que revisar cómo quedó instalada la pieza o probar con otra. También puede ser un bloqueo de activación.</p>
      </GuideSection>

      <GuideSection id="etiquetas" title="¿Qué significa cada etiqueta?" icon={<BsTags />}>
        <DataBand label="Historial de piezas y servicio · Requiere iOS 15.2 o posterior" title="Lo que puede decir cada pieza">
          <BandTable
            caption="Etiquetas del historial de piezas y servicio del iPhone"
            columns={["Etiqueta", "Qué significa"]}
            rows={[
              ["«Original»", "Pieza original de Apple, ya configurada."],
              ["«Usada»", "Pieza original que estuvo en otro iPhone. Aparece desde iOS 18, en iPhone 15 y posteriores."],
              ["«Desconocida»", "No es original, no está verificada ni vinculada, no funciona como se espera o fue modificada."],
              ["«Sin verificar»", "Se usa para la tarjeta lógica. Apple avisa que puede afectar a Apple Pay."],
              ["«Finalizar reparación»", "Falta correr el Asistente de reparación."],
            ]}
          />
          <p className="text-sm">Los nombres son los de las páginas de soporte de Apple en español. Apple escribe «Desconocida» o «Desconocido» según la página: es la misma etiqueta. En tu iPhone pueden variar con la versión de iOS.</p>
        </DataBand>
        <p>El historial no muestra lo mismo en todos los modelos. Los iPhone XR, XS y SE informan solo la batería. El iPhone 11 suma la pantalla. Del iPhone 12 en adelante aparecen batería, pantalla, tarjeta lógica, cámara frontal y cámaras traseras.</p>
      </GuideSection>

      <GuideSection id="que-cambia" title="¿Qué cambia en el uso con una pieza «Desconocida»?" icon={<BsSearch />}>
        <p>Depende de la pieza. Esto es lo que Apple informa para cada una:</p>
        <IconSteps numbered={false} steps={[
          { icon: <BsPhone />, title: "Pantalla", text: <p>Puede fallar el táctil, True Tone o el sensor de luz ambiental. El color puede verse amarillento o azulado, y el brillo puede ser menor.</p> },
          { icon: <BsBatteryHalf />, title: "Batería", text: <p>La condición de la batería puede no ser precisa o no estar disponible.</p> },
          { icon: <BsCamera />, title: "Cámara trasera", text: <p>Puede no enfocar bien o perder nitidez, y fallar el modo Retrato. La cámara no se bloquea.</p> },
          { icon: <BsPersonBoundingBox />, title: "Cámara frontal", text: <p>Face ID no funciona hasta calibrar. En iPhone 14 y posteriores, la cámara frontal no anda hasta completar la reparación o restaurar el equipo.</p> },
        ]} />
        <p>En todos los casos, Apple agrega que una pieza desconocida puede afectar el valor de canje. La diferencia entre un módulo original y uno alternativo la mostramos en <Link href="/guias/reparacion-pantalla-celular#comparar-pantallas">pantalla original, OLED o InCell</Link>.</p>
        <ShopNote title="Pantalla y batería de iPhone en Team Celular">
          <p>Antes de reparar te decimos si el repuesto es original o compatible, y el aviso de pieza desconocida no aparece. El cambio de pantalla de iPhone 11 a 17 va de {formatArsPrice(iphoneScreen.from)} a {formatArsPrice(iphoneScreen.to)}; el de batería de iPhone 11 a 16, de {formatArsPrice(iphoneBattery.from)} a {formatArsPrice(iphoneBattery.to)}, en efectivo.</p>
          <p>{BRAND_WORKSHOPS.iphone.notes[0].description} {IPHONE_PARTS_WARRANTY_MESSAGE} Más datos en <Link href="/guias/reparacion-iphone-buenos-aires">reparación de iPhone en Buenos Aires</Link>.</p>
        </ShopNote>
      </GuideSection>

      <GuideSection id="bloqueo" title="¿Y si la pieza viene de un iPhone bloqueado?" icon={<BsLock />}>
        <p>El bloqueo de activación también alcanza a las piezas: batería, pantalla, cámara frontal y Touch ID. Si vienen de un iPhone que quedó asociado a una cuenta, el Asistente pide la contraseña de esa cuenta de Apple.</p>
        <p>La otra salida es que el dueño anterior elimine el equipo en icloud.com/find y desactive el Modo Perdido. Apple aclara que no puede ayudar a quitar el bloqueo de piezas usadas. Nosotros tampoco: no hacemos desbloqueos ni trabajos sobre cuentas.</p>
        <p>Sin ese paso, la pieza queda con el aviso de reparación sin terminar. Por eso conviene saber de dónde sale un repuesto usado antes de aprobarlo.</p>
      </GuideSection>

      <GuideSection id="diagnostico" title="¿Cómo probar el iPhone después del arreglo?" icon={<BsCheck2Circle />}>
        <p>Los iPhone 14 y posteriores tienen un modo de diagnóstico. Con wifi disponible, se apaga el equipo y se enciende manteniendo el botón lateral, hasta que ofrece «Modo de diagnóstico». Prueba el audio, los pixeles de la pantalla, el táctil, Face ID y la calidad de imagen de las cámaras.</p>
        <p>El programa de autorreparación de Apple no muestra ningún país de Latinoamérica en su selector.</p>
      </GuideSection>
    </InfoGuidePage>
  );
}
