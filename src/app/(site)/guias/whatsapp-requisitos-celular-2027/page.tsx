import Link from "next/link";
import { BsAndroid2, BsApple, BsArrowLeftRight, BsCloudArrowUp, BsGear, BsQrCode } from "react-icons/bs";
import InfoGuidePage, { DataBand, GuideSection, ShopNote } from "@/components/seo/InfoGuidePage";
import BandTable from "@/components/guides/BandTable";
import ChoiceAdvisor, { type AdvisorOption } from "@/components/guides/ChoiceAdvisor";
import { IconSteps } from "@/components/guides/GuideVisuals";
import { INFO_GUIDES, infoGuide, infoGuideMetadata } from "@/lib/infoGuides";
import { BATTERY_PRICE_FLOOR, formatArsPrice } from "@/lib/repairPrices";

const guide = infoGuide("whatsapp");
const WHATSAPP_REQUIREMENTS = "https://faq.whatsapp.com/1150261202542208/?locale=es_LA";

export const metadata = infoGuideMetadata(guide);

const CASES: AdvisorOption[] = [
  { label: "Android 6.0 o más nuevo", heading: "WhatsApp sigue andando", body: "Es el mínimo vigente. WhatsApp no anunció un corte nuevo para Android. Cuando lo haga, va a avisar dentro de la app con varios recordatorios antes de la fecha." },
  { label: "Android 5.0 o 5.1", heading: "Quedó afuera el 8 de septiembre de 2026", body: "La app no abre hasta que el sistema se actualice. Si el fabricante no ofrece Android 6 para tu modelo, hay que pasar los chats a otro celular." },
  { label: "iPhone 6s, 7 o SE de 2016", heading: "Actualizalo a iOS 15.8.8 y sigue andando", body: "Apple publicó iOS 15.8.8 para esos modelos el 11 de mayo de 2026. Supera el mínimo de iOS 15.5, así que alcanza con instalarlo desde Configuración > General > Actualización de software." },
  { label: "iPhone con iOS 15.1 a 15.4", heading: "Actualizalo: los chats vuelven", body: "Desde el 30 de noviembre de 2026 WhatsApp no abre en esas versiones. Al actualizar a iOS 15.5 o posterior la app vuelve a funcionar con tus conversaciones." },
];

const faq = [
  { question: "¿Qué celulares se quedan sin WhatsApp en 2027?", answer: "WhatsApp no publicó un corte para 2027 ni una lista de modelos. El mínimo vigente es Android 6.0 e iOS 15.5. Las listas de modelos que circulan las arman los medios, no WhatsApp." },
  { question: "¿Qué pasa con mis chats si WhatsApp deja de funcionar en mi celular?", answer: "Quedan guardados en el teléfono, pero la app no los abre. Si hiciste una copia en Google Drive o iCloud antes del corte, los recuperás al instalar WhatsApp en otro celular con el mismo número." },
  { question: "¿El iPhone 7 sigue teniendo WhatsApp?", answer: "Sí, si está actualizado. Apple publicó iOS 15.8.8 para el iPhone 6s, el 7 y el SE de primera generación el 11 de mayo de 2026, y WhatsApp pide iOS 15.5 o posterior." },
  { question: "¿Puedo pasar los chats de Android a iPhone?", answer: "Sí, con la app Trasladar a iOS de Apple. El iPhone tiene que estar nuevo o restablecido de fábrica, con iOS 15.5 o posterior, el mismo número y los dos equipos enchufados en la misma red wifi. No pasa el historial de llamadas." },
  { question: "¿WhatsApp Business tiene los mismos requisitos?", answer: "Sí. El corte de Android 5 del 8 de septiembre de 2026 incluyó WhatsApp Business. La transferencia directa entre Android y iPhone, en cambio, no funciona en WhatsApp Business." },
];

export default function WhatsAppRequirementsGuide() {
  return (
    <InfoGuidePage
      guide={guide}
      eyebrow="Software · Antes de que la app deje de abrir"
      lead={<>
        <p>Si tu celular tiene Android 6.0 o iOS 15.5 en adelante, WhatsApp sigue andando en 2027. Esos son los mínimos desde el 30 de noviembre de 2026.</p>
        <p>WhatsApp no anunció un corte nuevo para 2027. Cuando lo haga, avisa dentro de la app con varios recordatorios antes de la fecha.</p>
      </>}
      keyPoints={[
        "El iPhone 6s, el 7 y el SE de 2016 siguen adentro si se actualizan a iOS 15.8.8.",
        "Android 5 quedó afuera el 8 de septiembre de 2026, también en WhatsApp Business.",
        "Hacé la copia de los chats antes del corte: después la app no abre.",
      ]}
      toc={[
        { href: "#tu-caso", label: "Tu caso" },
        { href: "#version", label: "Ver tu versión" },
        { href: "#cortes", label: "Cortes de 2026" },
        { href: "#chats", label: "Pasar los chats" },
      ]}
      faq={faq}
      links={[
        { href: WHATSAPP_REQUIREMENTS, label: "WhatsApp: sistemas operativos compatibles", note: "Página oficial con los mínimos de Android e iOS." },
        { href: "https://faq.whatsapp.com/481135090640375/", label: "WhatsApp: copia de seguridad de los chats", note: "Pasos para Google Drive en Android e iCloud en iPhone." },
      ]}
      sources={[
        { href: WHATSAPP_REQUIREMENTS, label: "WhatsApp: sistemas operativos compatibles e iOS 15.5 desde el 30 de noviembre de 2026" },
        { href: "https://wabetainfo.com/whatsapp-ends-support-for-older-android-versions-today/", label: "WABetaInfo: fin del soporte para Android 5 (8 de septiembre de 2026)" },
        { href: "https://wabetainfo.com/whatsapp-drops-support-for-ios-versions-older-than-ios-15-5/", label: "WABetaInfo: fin del soporte para iOS anterior a 15.5 (30 de noviembre de 2026)" },
        { href: "https://9to5mac.com/2026/06/10/whatsapp-to-drop-support-for-these-older-ios-and-ipados-versions-later-this-year/", label: "9to5Mac: anuncio del corte de iOS (10 de junio de 2026)" },
        { href: "https://www.infobae.com/tecno/2026/04/27/whatsapp-dejara-fuera-de-servicio-telefonos-con-versiones-antiguas-de-android-pasos-para-actualizar-y-no-perder-tu-cuenta/", label: "Infobae: qué pasa con la cuenta tras el corte de Android (27 de abril de 2026)" },
        { href: "https://www.bloomberglinea.com/tecnologia/estos-son-los-telefonos-que-se-quedaran-sin-whatsapp-en-septiembre-2026/", label: "Bloomberg Línea: WhatsApp no publicó lista de modelos (2 de septiembre de 2026)" },
        { href: "https://support.apple.com/en-us/127114", label: "Apple: iOS 15.8.8 para iPhone 6s, 7 y SE de primera generación (11 de mayo de 2026)" },
        { href: "https://faq.whatsapp.com/686469079565350/?locale=es_LA", label: "WhatsApp: pasar chats de Android a iPhone" },
        { href: "https://faq.whatsapp.com/1295296267926284/?locale=es_LA", label: "WhatsApp: pasar chats de iPhone a Android" },
        { href: "https://support.google.com/android/answer/7680439?hl=es-419", label: "Google: ver y actualizar la versión de Android" },
      ]}
      related={[
        { href: INFO_GUIDES.actualizaciones.path, label: "Hasta cuándo se actualiza tu celular" },
        { href: INFO_GUIDES.comprarUsado.path, label: "Comprar un celular usado" },
        { href: "/guias/reparar-celular-o-comprar-otro", label: "¿Reparar o comprar otro?" },
        { href: INFO_GUIDES.esim.path, label: "Pasar la eSIM a otro celular" },
        { href: "/reparaciones/cambio-bateria-caba", label: "Cambio de batería" },
        { href: "/guias/reparacion-iphone-buenos-aires#costos-reparacion-iphone", label: "Precios de iPhone por modelo" },
      ]}
    >
      <GuideSection id="tu-caso" title="¿Tu celular sigue teniendo WhatsApp?">
        <p>Depende de la versión del sistema, no de la marca ni del año del equipo. Elegí la tuya.</p>
        <ChoiceAdvisor title="WhatsApp según la versión del sistema" legend="Qué tiene tu celular" name="whatsapp-version" options={CASES} />
      </GuideSection>

      <GuideSection id="version" title="¿Cómo ves qué versión tiene tu celular?">
        <IconSteps numbered={false} steps={[
          { icon: <BsAndroid2 />, title: "Android", text: <p>Configuración &gt; Acerca del teléfono &gt; Versión de Android. Para buscar una actualización: Configuración &gt; Sistema &gt; Actualizaciones de software.</p> },
          { icon: <BsApple />, title: "iPhone", text: <p>Configuración &gt; General &gt; Información. La actualización está en Configuración &gt; General &gt; Actualización de software.</p> },
          { icon: <BsGear />, title: "Si no aparece ninguna actualización", text: <p>El fabricante dejó de dar versiones nuevas para ese modelo. Revisá cuánto soporte le queda en <Link href={INFO_GUIDES.actualizaciones.path}>hasta cuándo se actualiza tu celular</Link>.</p> },
        ]} />
      </GuideSection>

      <GuideSection id="cortes" title="¿Qué cambió en 2026?">
        <p>Hubo dos cortes. WhatsApp los avisó meses antes dentro de la app y no publicó lista de modelos: dice que revisa cada tanto qué sistemas soporta.</p>
        <DataBand label="Leído en la ayuda de WhatsApp el 8 de diciembre de 2026" title="Mínimos de WhatsApp">
          <BandTable
            caption="Requisitos de sistema de WhatsApp"
            columns={["Sistema", "Mínimo vigente", "Desde", "Quedó afuera"]}
            rows={[
              ["Android", "6.0", "8 de septiembre de 2026", "Android 5.0 y 5.1"],
              ["iOS", "15.5", "30 de noviembre de 2026", "iOS 15.1 a 15.4"],
              ["KaiOS", "Sin soporte", "—", "Todos, sin copia ni restauración"],
            ]}
          />
          <p className="text-sm">La página de requisitos todavía menciona iOS 15.1 junto al aviso del cambio a 15.5. Tomamos 15.5 porque la fecha ya pasó.</p>
        </DataBand>
        <p>Si un artículo te dice que tu modelo se queda sin WhatsApp en tal mes de 2027, fijate de dónde sale. Hasta hoy, WhatsApp no publicó nada para 2027.</p>
      </GuideSection>

      <GuideSection id="chats" title="¿Cómo pasás los chats a otro celular?">
        <p>Primero hacé la copia, con el celular viejo todavía andando. Después elegí el camino según los dos equipos.</p>
        <IconSteps steps={[
          { icon: <BsCloudArrowUp />, title: "Copia en la nube", text: <p>En WhatsApp: Ajustes &gt; Chats &gt; Copia de seguridad. En Android se guarda en Google Drive; en iPhone, en iCloud. Solo se restaura la última copia que terminó bien.</p> },
          { icon: <BsArrowLeftRight />, title: "De Android a iPhone", text: <p>Con la app Trasladar a iOS. El iPhone tiene que estar nuevo o restablecido de fábrica y con el mismo número.</p> },
          { icon: <BsQrCode />, title: "De iPhone a Android", text: <p>Con un código QR, por wifi. El Android necesita Android 6 o posterior. Pasa el historial de llamadas pero no los estados.</p> },
        ]} />
        <ShopNote title="¿Vale la pena arreglar el celular viejo?">
          <p>Si el equipo todavía recibe la versión que pide WhatsApp y lo que falla es la batería, el cambio arranca en {formatArsPrice(BATTERY_PRICE_FLOOR)}. Si ya no se actualiza, lo pensamos con vos en <Link href="/guias/reparar-celular-o-comprar-otro">reparar o comprar otro</Link>.</p>
        </ShopNote>
      </GuideSection>
    </InfoGuidePage>
  );
}
