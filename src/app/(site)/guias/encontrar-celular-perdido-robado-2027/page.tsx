import Link from "next/link";
import { BsGeoAlt, BsLock, BsShieldExclamation, BsSim, BsTelephone, BsTrash, BsWhatsapp } from "react-icons/bs";
import InfoGuidePage, { DataBand, GuideSection, ShopNote } from "@/components/seo/InfoGuidePage";
import BandTable from "@/components/guides/BandTable";
import ChoiceAdvisor, { type AdvisorOption } from "@/components/guides/ChoiceAdvisor";
import { IconSteps } from "@/components/guides/GuideVisuals";
import { INFO_GUIDES, infoGuide, infoGuideMetadata } from "@/lib/infoGuides";

const guide = infoGuide("celularPerdido");
const ENACOM_IMEI = "https://imei.enacom.gob.ar/";
const GOB_TUCELULAR = "https://www.argentina.gob.ar/seguridad/tucelular";

export const metadata = infoGuideMetadata(guide);

const SYSTEMS: AdvisorOption[] = [
  { label: "Android", heading: "Entrá a google.com/android/find", body: "Es Localizador, el servicio de Google. Con tu cuenta ves la ubicación en el mapa, con unos 20 metros de precisión, o la última conocida. Podés hacerlo sonar 5 minutos al máximo aunque esté en silencio, marcarlo como perdido o borrarlo." },
  { label: "iPhone", heading: "Entrá a iCloud.com/find", body: "Es Encontrar, el servicio de Apple. Elegí Marcar como perdido: bloquea el equipo con el código y suspende Apple Pay. No pide código de verificación para entrar. Si está sin conexión, la red de Encontrar muestra la última ubicación hasta 7 días." },
  { label: "Samsung", heading: "Entrá a smartthingsfind.samsung.com", body: "Con tu cuenta Samsung ves la ubicación, que se actualiza cada unos 15 minutos. El Modo perdido impide apagarlo y deshabilita Samsung Pass. También sirve Localizador de Google, porque un Galaxy es Android." },
];

const faq = [
  { question: "¿Cómo localizo mi celular desde otro teléfono o la computadora?", answer: "Si es Android, entrá a google.com/android/find con tu cuenta de Google. Si es iPhone, a iCloud.com/find con tu cuenta de Apple. Si es Samsung, también podés usar smartthingsfind.samsung.com con tu cuenta Samsung." },
  { question: "¿Se puede encontrar un celular apagado?", answer: "Se ve la última ubicación conocida. La serie Pixel 8 se puede ubicar durante varias horas después de apagada si tenía Bluetooth y ubicación activados. Apple muestra la última ubicación hasta 7 días con la red de Encontrar." },
  { question: "¿Cómo bloqueo el IMEI de un celular robado en Argentina?", answer: "Llamá gratis al *910 desde cualquier teléfono. Da de baja la línea y bloquea el equipo. Desde la Resolución ENACOM 734/2026, la compañía tiene que bloquear la línea y el último IMEI asociado sin excepción." },
  { question: "¿Cómo veo el IMEI si ya no tengo el celular?", answer: "Está impreso en la caja del equipo. Si lo tenés, marcá *#06# hoy y guardalo: es el número de 15 dígitos que identifica al celular." },
  { question: "¿Conviene borrar el celular robado?", answer: "Al final. Si lo borrás desde Localizador, el equipo deja de aparecer en el mapa. Apple aclara que el borrado no se puede deshacer y que no hay que quitar el equipo de Encontrar, porque eso elimina el bloqueo de activación." },
  { question: "¿Pueden usar mi WhatsApp si me roban el celular?", answer: "Para cortarlo, pedí una SIM nueva con tu número y volvé a registrar WhatsApp en otro equipo: eso cierra la sesión en el robado. WhatsApp aclara que no puede ubicar el teléfono ni cerrar la sesión desde WhatsApp Web." },
];

export default function LostPhoneGuide() {
  return (
    <InfoGuidePage
      guide={guide}
      eyebrow="Seguridad · Qué hacer primero"
      lead={<>
        <p>Desde una computadora o un celular prestado, entrá a google.com/android/find si es Android o a iCloud.com/find si es iPhone. Ahí ves dónde está y lo bloqueás.</p>
        <p>Si te lo robaron, llamá gratis al *910: da de baja la línea y bloquea el IMEI. No vayas a buscarlo vos.</p>
      </>}
      keyPoints={[
        "Primero marcalo como perdido; borralo solo al final, porque después deja de aparecer en el mapa.",
        "El *910 es gratis desde cualquier teléfono y bloquea línea y equipo.",
        "Anotá hoy el IMEI con *#06#: si te lo roban, ya no lo vas a poder marcar.",
      ]}
      toc={[
        { href: "#ubicar", label: "Ubicarlo" },
        { href: "#pasos", label: "Qué hacer en orden" },
        { href: "#bloqueo", label: "Bloqueo del IMEI" },
        { href: "#whatsapp", label: "WhatsApp y la línea" },
      ]}
      faq={faq}
      links={[
        { href: "https://www.google.com/android/find", label: "Localizador de Google", note: "Ubicar, hacer sonar, bloquear o borrar un Android." },
        { href: "https://www.icloud.com/find", label: "Encontrar en iCloud", note: "Marcar como perdido o borrar un iPhone." },
        { href: "https://smartthingsfind.samsung.com/", label: "SmartThings Find", note: "Ubicar y bloquear un Galaxy con la cuenta Samsung." },
        { href: ENACOM_IMEI, label: "ENACOM: consulta de IMEI", note: "Ver si un equipo está bloqueado por denuncia." },
      ]}
      sources={[
        { href: "https://support.google.com/android/answer/6160491?hl=es-419", label: "Google: buscar, bloquear o borrar un dispositivo Android perdido" },
        { href: "https://support.google.com/nexus/answer/3265955?hl=es", label: "Google: red de Localizador y ubicación del Pixel apagado" },
        { href: "https://support.apple.com/es-lamr/120837", label: "Apple: si te roban el iPhone (1 de julio de 2026)" },
        { href: "https://support.apple.com/es-lamr/101593", label: "Apple: cómo encontrar el iPhone perdido (22 de septiembre de 2026)" },
        { href: "https://support.apple.com/es-lamr/HT210515", label: "Apple: red de Encontrar (1 de octubre de 2026)" },
        { href: "https://www.samsung.com/ar/support/apps-services/how-to-find-a-registered-device-or-update-the-location-in-smartthings-find/", label: "Samsung Argentina: funciones de SmartThings Find (7 de marzo de 2026)" },
        { href: "https://www.samsung.com/ar/support/apps-services/use-smartthings-find-with-the-smartthings-app/", label: "Samsung Argentina: búsqueda sin conexión" },
        { href: GOB_TUCELULAR, label: "Argentina.gob.ar: denuncia al *910" },
        { href: "https://www.argentina.gob.ar/justicia/derechofacil/aplicalaley/me-robaron-el-celular", label: "Derecho Fácil: obligaciones de la compañía (Resolución ENACOM 2459/2016)" },
        { href: "https://www.boletinoficial.gob.ar/detalleAviso/primera/345882/20260813", label: "Boletín Oficial: Resolución ENACOM 734/2026 (13 de agosto de 2026)" },
        { href: ENACOM_IMEI, label: "ENACOM: consulta de IMEI" },
        { href: "https://faq.whatsapp.com/1007324800132703/?locale=es_LA", label: "WhatsApp: teléfono perdido o robado" },
      ]}
      related={[
        { href: INFO_GUIDES.esim.path, label: "Pasar la eSIM a otro celular" },
        { href: INFO_GUIDES.comprarUsado.path, label: "Comprar un celular usado" },
        { href: INFO_GUIDES.codigos.path, label: "Códigos para probar el celular" },
        { href: INFO_GUIDES.whatsapp.path, label: "Requisitos de WhatsApp" },
      ]}
    >
      <GuideSection id="ubicar" title="¿Cómo lo ubicás desde otro equipo?" icon={<BsGeoAlt />}>
        <p>Necesitás la cuenta con la que lo configuraste. Elegí el sistema del celular perdido.</p>
        <ChoiceAdvisor title="Dónde buscarlo según el sistema" legend="Celular perdido" name="sistema-perdido" options={SYSTEMS} />
        <p>Para que funcione, el equipo tenía que tener la cuenta iniciada y el servicio activado. Google pide además bloqueo de pantalla para la búsqueda sin conexión, que usa otros Android cercanos.</p>
      </GuideSection>

      <GuideSection id="pasos" title="¿Qué hacés, en qué orden?">
        <IconSteps steps={[
          { icon: <BsGeoAlt />, title: "Ubicalo y hacelo sonar", text: <p>Si está cerca, en tu casa o en el auto, el sonido te lleva hasta él: suena 5 minutos aunque esté en silencio.</p> },
          { icon: <BsLock />, title: "Marcalo como perdido", text: <p>Lo bloquea aunque lo prendan. Apple aconseja no poner tus datos de contacto en esa pantalla, porque los usan para engañarte y sacarte la clave.</p> },
          { icon: <BsShieldExclamation />, title: "Si te lo robaron, no vayas a buscarlo", text: <p>Apple pide avisar a la policía, que puede pedirte el número de serie. Hacé la denuncia y guardá el número.</p> },
          { icon: <BsTelephone />, title: "Llamá al *910", text: <p>Gratis y desde cualquier teléfono. Da de baja la línea y bloquea el equipo.</p> },
          { icon: <BsTrash />, title: "Borralo al final", text: <p>Si das por perdidos los datos. Después del borrado ya no aparece en el mapa. En iPhone, no lo quites de Encontrar: así mantiene el bloqueo de activación.</p> },
        ]} />
      </GuideSection>

      <GuideSection id="bloqueo" title="¿Cómo funciona el bloqueo del IMEI en Argentina?">
        <p>El IMEI es el número de 15 dígitos que identifica al equipo, no a la línea. Cuando denunciás el robo, la compañía bloquea la línea y el último IMEI que usó esa línea.</p>
        <DataBand label="Normas vigentes · Revisado el 8 de diciembre de 2026" title="Qué dice la regulación">
          <BandTable
            caption="Bloqueo de celulares robados en Argentina"
            columns={["Qué", "Cómo"]}
            rows={[
              ["Denuncia", "*910, gratis, desde cualquier teléfono, o en tu compañía"],
              ["Qué se bloquea", "La línea y el último IMEI asociado"],
              ["Obligación de la compañía", "Bloquear sin excepción (Resolución ENACOM 734/2026, que modifica la 2459/2016)"],
              ["Quién desbloquea", "Solo la compañía, y puede pedirte el número de denuncia"],
              ["Consulta", "imei.enacom.gob.ar muestra si un equipo está bloqueado"],
            ]}
          />
        </DataBand>
        <p>Por eso conviene tener el IMEI anotado. Está en la caja y se ve marcando *#06#. Si vas a comprar un usado, consultalo en ENACOM antes de pagar: lo explicamos en <Link href={INFO_GUIDES.comprarUsado.path}>qué revisar antes de comprar un celular usado</Link>.</p>
      </GuideSection>

      <GuideSection id="whatsapp" title="¿Qué hacés con WhatsApp y la línea?" icon={<BsWhatsapp />}>
        <IconSteps numbered={false} steps={[
          { icon: <BsSim />, title: "Pedí una SIM o una eSIM nueva con tu número", text: <p>Con la línea dada de baja, la compañía te da otra con el mismo número. Si usabas eSIM, mirá <Link href={INFO_GUIDES.esim.path}>cómo pedirla en cada operador</Link>.</p> },
          { icon: <BsWhatsapp />, title: "Registrá WhatsApp en otro equipo", text: <p>Al verificar tu número en otro celular, se cierra la sesión en el robado. WhatsApp no puede ubicar el teléfono por vos.</p> },
        ]} />
        <ShopNote title="Si lo recuperás con daños">
          <p>Si vuelve con la pantalla rota o mojado, antes de usarlo probá el táctil y los sensores con los <Link href={INFO_GUIDES.codigos.path}>códigos de prueba de tu marca</Link> y, si algo falla, contanos qué ves.</p>
        </ShopNote>
      </GuideSection>
    </InfoGuidePage>
  );
}
