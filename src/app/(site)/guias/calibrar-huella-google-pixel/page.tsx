import Link from "next/link";
import InfoGuidePage, { DataBand, GuideSection, ShopNote } from "@/components/seo/InfoGuidePage";
import BandTable from "@/components/guides/BandTable";
import ChoiceAdvisor, { type AdvisorOption } from "@/components/guides/ChoiceAdvisor";
import { getBrandGuideConfig } from "@/app/(site)/guias/brandGuideConfigs";
import { INFO_GUIDES, infoGuide, infoGuideMetadata } from "@/lib/infoGuides";
import { formatArsPrice } from "@/lib/repairPrices";

const guide = infoGuide("huellaPixel");
const PIXEL_GUIDE = "/guias/reparacion-google-pixel-buenos-aires";
const pixel = getBrandGuideConfig("reparacion-google-pixel-buenos-aires");
const screenPrice = pixel.repairPrices!.find((price) => price.name === "Cambio de pantalla")!;
const TOOL_URL = "https://pixelrepair.withgoogle.com/udfps";
const SETTINGS_PATH = "Configuración > Seguridad y privacidad > Desbloqueo del dispositivo > Desbloqueo facial y con huellas dactilares";
const SENSOR_MESSAGE = "«No se puede usar el sensor de huellas dactilares. Consulta a un proveedor de reparaciones.»";

export const metadata = infoGuideMetadata(guide);

// Lista que sirve hoy la herramienta de Google, leída el 1 de diciembre de 2026.
const IN_LIST = "Está en la lista de Google";
const MODELS: AdvisorOption[] = [
  { label: "Pixel 6 a 8a", heading: IN_LIST, body: "Pixel 6, 6 Pro, 6a, 7, 7 Pro, 7a, 8, 8 Pro y 8a se calibran con la herramienta después de cambiar la pantalla." },
  { label: "Pixel 9a y 10a", heading: IN_LIST, body: "Google los sumó a la herramienta. Se calibran igual que los modelos anteriores." },
  { label: "Pixel 9, 9 Pro y 9 Pro XL", heading: "No figura en la lista de Google", body: "Las guías de iFixit del Pixel 9 y del 9 Pro mandan a usar la misma herramienta, y en sus comentarios hay quienes reciben el error de software no encontrado. Preguntá antes de cambiar la pantalla." },
  { label: "Pixel 10 y 11", heading: "No figura en la lista de Google", body: "La herramienta no nombra a los Pixel 10, 10 Pro, 10 Pro XL ni a la familia 11. Con un modelo fuera de la lista avisa que el equipo no es compatible." },
  { label: "Pixel Fold", heading: "No usa esta herramienta", body: "El sensor del Pixel Fold está en el botón de encendido, no debajo de la pantalla." },
  { label: "Pixel 5a o anterior", heading: "No usa esta herramienta", body: "Tienen un sensor físico, fuera de la pantalla. No se calibra con esta herramienta." },
];

const faq = [
  { question: "¿Por qué no anda la huella de mi Pixel después de cambiar la pantalla?", answer: `Porque falta calibrar el sensor, que va debajo de la pantalla. Google lo exige cada vez que se reemplaza. Hasta entonces el teléfono muestra ${SENSOR_MESSAGE} Se resuelve con la herramienta de Google en ${TOOL_URL.replace("https://", "")}.` },
  { question: "¿Calibrar la huella del Pixel borra los datos?", answer: "No. Al terminar, la herramienta de Google indica que no es necesario restablecer la configuración de fábrica. Solo hay que reiniciar el teléfono." },
  { question: "¿Qué modelos de Pixel se pueden calibrar?", answer: "Pixel 6, 6 Pro, 6a, 7, 7 Pro, 7a, 8, 8 Pro, 8a, 9a y 10a. Es la lista que muestra la herramienta de Google al 1 de diciembre de 2026. Los Pixel 9, 10 y 11 y los Fold no figuran." },
  { question: "¿Se puede calibrar la huella con una pantalla no original?", answer: "Google no lo aclara. La herramienta descarga un archivo de calibración propio de cada equipo y valida el número de serie de la pantalla. Si esa validación falla, no instala nada. Preguntá por la huella antes de aprobar el repuesto." },
  { question: "¿Cuánto sale cambiar la pantalla de un Pixel en Team Celular?", answer: `El cambio de pantalla de Google Pixel va de ${formatArsPrice(screenPrice.from)} a ${formatArsPrice(screenPrice.to)}, según el modelo. Atendemos en Paraguay 2451, Recoleta, y Amenábar 2032, Belgrano.` },
];

export default function PixelFingerprintGuide() {
  return (
    <InfoGuidePage
      guide={guide}
      eyebrow="Google Pixel · Después de cambiar la pantalla"
      lead={<>
        <p>Cuando se cambia la pantalla de un Pixel 6 a 8a, de un 9a o de un 10a, el sensor de huella queda sin funcionar hasta que se calibra. Se hace con una herramienta de Google que corre en Chrome, con el teléfono conectado por USB.</p>
        <p>No borra tus datos ni pide restablecer el teléfono.</p>
      </>}
      keyPoints={[
        "La herramienta acepta Pixel 6, 6 Pro, 6a, 7, 7 Pro, 7a, 8, 8 Pro, 8a, 9a y 10a.",
        "Los Pixel 9, 10 y 11 no están en la lista de Google.",
        "Si no cambiaste la pantalla, no hace falta calibrar: probá primero los pasos básicos.",
      ]}
      toc={[
        { href: "#cuando", label: "Cuándo hace falta" },
        { href: "#modelos", label: "Qué modelos" },
        { href: "#pasos", label: "Paso a paso" },
        { href: "#errores", label: "Errores" },
        { href: "#sin-reparacion", label: "Sin cambio de pantalla" },
      ]}
      faq={faq}
      sources={[
        { href: TOOL_URL, label: "Google: herramienta de calibración de huella para Pixel" },
        { href: "https://support.google.com/pixelphone/answer/14257407?hl=es-419", label: "Google: reparar un teléfono Pixel y repuestos originales" },
        { href: "https://support.google.com/pixelphone/answer/13537318?hl=es-419", label: "Google: solucionar problemas con la huella dactilar" },
        { href: "https://www.ifixit.com/Guide/How+to+Calibrate+the+Fingerprint+Sensor+in+your+Google+Pixel+Phone/166753", label: "iFixit: cómo calibrar el sensor de huella de un Pixel (26 de enero de 2026)" },
        { href: "https://www.ifixit.com/Guide/Google+Pixel+9+Screen+Replacement/175887", label: "iFixit: cambio de pantalla del Pixel 9 (20 de mayo de 2025)" },
      ]}
      related={[
        { href: PIXEL_GUIDE, label: "Reparación de Google Pixel en Buenos Aires" },
        { href: "/reparaciones/cambio-pantalla-caba", label: "Cambio de pantalla en CABA" },
        { href: "/guias/reparacion-pantalla-celular", label: "Pantalla original, OLED o InCell" },
        { href: INFO_GUIDES.aperturaPixel.path, label: "Por dónde se abre un Pixel" },
      ]}
    >
      <GuideSection id="cuando" title="¿Cuándo hay que calibrar la huella?">
        <p>Después de cambiar la pantalla. En estos Pixel el lector de huella va debajo del vidrio. En el repuesto original viene integrado en el módulo de pantalla. Google lo dice en la propia herramienta: la calibración es obligatoria si se reemplaza la pantalla.</p>
        <p>Sin ese paso, el teléfono muestra este aviso: {SENSOR_MESSAGE}</p>
        <p>Si nadie abrió el equipo y la huella empezó a fallar sola, el problema es otro. Andá directo a <a href="#sin-reparacion">los pasos sin cambio de pantalla</a>.</p>
      </GuideSection>

      <GuideSection id="modelos" title="¿Qué Pixel se pueden calibrar?">
        <p>La herramienta trabaja con una lista cerrada de modelos. Si conectás uno que no figura, avisa que el equipo no es compatible y no instala nada.</p>
        <ChoiceAdvisor title="Elegí tu Pixel" legend="Modelo" name="pixel-modelo" options={MODELS} />
        <DataBand label="Herramienta de Google · Leída el 1 de diciembre de 2026" title="Modelos y calibración">
          <BandTable caption="Qué modelos de Pixel acepta la herramienta de calibración" columns={["Modelo", "Calibración"]} rows={MODELS.map((model) => [model.label, model.heading])} />
        </DataBand>
        <p>De los {pixel.workshop!.stats[0].value} Pixel que recibimos {pixel.workshop!.period}, los que más entran son Pixel 6, 7, 7a y 7 Pro. Los cuatro están en la lista.</p>
      </GuideSection>

      <GuideSection id="pasos" title="¿Cómo se calibra, paso a paso?">
        <p>Necesitás una computadora con Chrome actualizado, un cable USB y conexión a internet. La herramienta descarga un archivo de calibración que es propio de cada teléfono. En Windows hay que instalar antes el controlador USB de Google.</p>
        <ol className="list-decimal space-y-3 pl-6">
          <li>Apagá el Pixel. Mantené presionados los botones de subir volumen y encendido.</li>
          <li>Entrá al modo fastboot. Mantené presionados encendido y bajar volumen unos tres segundos, hasta ver una pantalla negra con un triángulo rojo.</li>
          <li>Conectá el teléfono a la computadora y abrí <a href={TOOL_URL} rel="noopener noreferrer">pixelrepair.withgoogle.com/udfps</a> en Chrome. Elegí «Conectar dispositivo» y seleccioná tu Pixel en la ventana que abre el navegador.</li>
          <li>Tocá «Instalar software». No desconectes el cable mientras instala.</li>
          <li>Reiniciá el teléfono. El aviso del sensor desaparece y no hace falta restablecerlo de fábrica.</li>
        </ol>
        <p>Si después no reconoce tu dedo, borrá la huella y registrala de nuevo. Está en {SETTINGS_PATH}.</p>
        <p>iFixit suma dos pasos en su guía: activar las opciones de desarrollador y la depuración USB. Google no los pide.</p>
      </GuideSection>

      <GuideSection id="errores" title="¿Qué significan los errores de la herramienta?">
        <DataBand label="Mensajes de la herramienta de Google" title="Qué dice y qué revisar">
          <BandTable
            caption="Errores de la herramienta de calibración y qué revisar"
            columns={["Mensaje", "Qué revisar"]}
            rows={[
              ["«No se pudo encontrar el software de calibración único para este dispositivo»", "La herramienta busca un archivo propio de cada equipo y no lo encontró. Repetí el proceso; si sigue, consultá por el repuesto de pantalla."],
              ["«Couldn't validate calibration software signature matches device»", "El número de serie de la pantalla no es válido o la firma del archivo no coincide con el equipo."],
              ["«This is not a compatible device»", "El modelo no está en la lista o la herramienta no detecta un sensor."],
              ["«No se pudo descargar el software» o «Network error»", "Conexión. Probá otro cable, revisá el permiso de dispositivos USB de Chrome y confirmá que el teléfono muestre el triángulo rojo."],
            ]}
          />
        </DataBand>
        <p>No encontramos una explicación de Google sobre las pantallas no originales. Lo que sí hace la herramienta es validar el número de serie de la pantalla y la firma del archivo. Por eso el repuesto importa.</p>
        <p>Google vende repuestos originales de Pixel a través de iFixit. Argentina no está entre los países de ese programa.</p>
        <ShopNote title={`Cambio de pantalla de Pixel desde ${formatArsPrice(screenPrice.from)}`}>
          <p>En Team Celular va de {formatArsPrice(screenPrice.from)} a {formatArsPrice(screenPrice.to)}, según el modelo. Al pedir el presupuesto, preguntá por la huella: depende del modelo y del repuesto. Más datos en <Link href={PIXEL_GUIDE}>reparación de Google Pixel en Buenos Aires</Link>.</p>
        </ShopNote>
      </GuideSection>

      <GuideSection id="sin-reparacion" title="¿Y si la huella falla sin haber cambiado la pantalla?">
        <p>Entonces no es un tema de calibración. Google recomienda estos pasos para los Pixel 6 y posteriores, en este orden:</p>
        <ol className="list-decimal space-y-1 pl-6">
          <li>Actualizá Android.</li>
          <li>Apoyá el dedo firme sobre el sensor.</li>
          <li>Limpiá la pantalla.</li>
          <li>Usá el mismo dedo que registraste. Podés guardar hasta cuatro huellas.</li>
          <li>Si tenés los dedos muy secos, hidratalos.</li>
          <li>Borrá la huella y registrala de nuevo.</li>
        </ol>
        <p>Con un protector de pantalla, Google pide que tenga la certificación Made for Google. Al sol fuerte, dale sombra al sensor.</p>
        <p>Si nada de eso alcanza y el equipo tuvo un golpe o entró en contacto con agua, hace falta revisarlo. Contanos el modelo y qué pasó desde <Link href="/presupuesto-reparacion#solicitar-presupuesto">el formulario de presupuesto</Link>.</p>
      </GuideSection>
    </InfoGuidePage>
  );
}
