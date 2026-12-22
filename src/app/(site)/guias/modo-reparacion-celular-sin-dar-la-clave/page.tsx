import Image from "next/image";
import Link from "next/link";
import { BsApple, BsArrowRepeat, BsCloudUpload, BsEyeSlash, BsFileEarmarkText, BsGear, BsListCheck, BsShieldLock, BsWallet2, BsWhatsapp } from "react-icons/bs";
import InfoGuidePage, { DataBand, GuideSection, ShopNote } from "@/components/seo/InfoGuidePage";
import BandTable from "@/components/guides/BandTable";
import ChoiceAdvisor, { type AdvisorOption } from "@/components/guides/ChoiceAdvisor";
import GuideChecklist from "@/components/guides/GuideChecklist";
import { IconSteps } from "@/components/guides/GuideVisuals";
import { BUDGET_RESPONSE_MESSAGE } from "@/lib/copyStandards";
import { infoGuide, infoGuideMetadata } from "@/lib/infoGuides";

const guide = infoGuide("modoReparacion");
const PIXEL_URL = "https://support.google.com/pixelphone/answer/14266732?hl=es-419";
const SAMSUNG_URL = "https://www.samsung.com/ar/support/mobile-devices/how-to-use-maintenance-mode-on-your-galaxy-smartphone-or-tablet/";
const APPLE_URL = "https://support.apple.com/es-lamr/109519";
const BACKUP_IPHONE = "https://support.apple.com/es-lamr/118426";
const BACKUP_ANDROID = "https://support.google.com/android/answer/2819582?hl=es-419";
const BACKUP_WHATSAPP = "https://faq.whatsapp.com/481135090640375/?locale=es_LA";

export const metadata = infoGuideMetadata(guide);

// Qué ofrece cada marca, según su propia página de soporte, al 1 de diciembre de 2026.
const BRANDS: AdvisorOption[] = [
  { label: "Google Pixel", heading: "Modo de reparación", body: "Está en Configuración > Sistema > Modo de reparación, desde Android 14. Necesita 2 GB libres. Para salir pide tu PIN, patrón o contraseña, y Google indica no dárselo al técnico." },
  { label: "Samsung Galaxy", heading: "Modo mantenimiento", body: "Está en Ajustes > Cuidado del dispositivo > Modo mantenimiento, en la línea S20 y posteriores con Android 13 o superior. Esconde fotos, videos, contactos, llamadas, mensajes y chats." },
  { label: "iPhone", heading: "No tiene un modo que esconda datos", body: "Apple pide hacer una copia, quitar las tarjetas de Wallet y preparar la función Encontrar. En iOS 27 eso se hace desde la app Encontrar, con la opción para reparar o canjear." },
  { label: "Motorola y Xiaomi", heading: "Sin página oficial", body: "No encontramos un modo de reparación documentado por Motorola. De Xiaomi hay notas de prensa sobre uno en HyperOS 3, sin página oficial. Hacé la copia antes de entregarlo." },
];

const faq = [
  { question: "¿Tengo que dar la clave del celular al dejarlo en un servicio técnico?", answer: "En Team Celular pedimos el PIN para probar todas las funciones antes de devolver el equipo: táctil, parlantes, colores de la pantalla, micrófonos, señal y carga. En un Pixel o un Samsung podés activar antes el modo de reparación o el modo mantenimiento, pensados para que el técnico pruebe las funciones principales sin ver tus fotos ni tus chats." },
  { question: "¿El modo mantenimiento de Samsung borra mis datos?", answer: "No. Los esconde mientras está activo y vuelven al salir. Igual Samsung pide hacer una copia antes, porque el servicio técnico podría tener que borrar el equipo durante la reparación." },
  { question: "¿Cómo salgo del modo mantenimiento de Samsung?", answer: "Bajá el panel rápido, tocá «Salir», confirmá con tu PIN, patrón o contraseña y reiniciá el equipo. En un Pixel se sale desde la notificación o desde el mismo menú donde lo activaste." },
  { question: "¿Qué tengo que hacer en un iPhone antes de llevarlo a reparar?", answer: "Hacer una copia de seguridad, quitar las tarjetas de Wallet y dejar lista la función Encontrar. Con iOS 27 se activa la opción de reparación desde la app Encontrar. Con iOS 26 o anterior, Apple pide desactivar Encontrar." },
  { question: "¿Por qué mi iPhone no me deja desactivar Encontrar?", answer: "Porque tiene activa la Protección del dispositivo en caso de robo. Fuera de una ubicación conocida, desactivarla exige una espera de seguridad de una hora. Hacelo en tu casa antes de salir." },
  { question: "¿El modo reparación reemplaza la copia de seguridad?", answer: "No. Google avisa que, si hay que reemplazar el almacenamiento, los datos se borran aunque el modo esté activo. La copia se hace siempre." },
];

export default function RepairModeGuide() {
  return (
    <InfoGuidePage
      guide={guide}
      eyebrow="Privacidad · Antes de dejar el equipo"
      lead={<>
        <p>Un Pixel o un Samsung Galaxy se pueden dejar en un servicio técnico sin entregar la clave. Los dos tienen un modo que esconde fotos, mensajes y chats, y deja al técnico usar las funciones principales.</p>
        <p>El iPhone no tiene un modo así. Ahí el trabajo es otro: copia de seguridad y dejar lista la función Encontrar antes de salir de tu casa.</p>
      </>}
      keyPoints={[
        "Pixel: Configuración > Sistema > Modo de reparación. Samsung: Ajustes > Cuidado del dispositivo > Modo mantenimiento.",
        "El modo no reemplaza la copia de seguridad. Google y Samsung piden hacerla igual.",
        "iPhone: la Protección en caso de robo puede demorarte una hora si la desactivás fuera de tu casa.",
      ]}
      toc={[
        { href: "#tu-marca", label: "Qué tiene tu marca" },
        { href: "#activar", label: "Cómo se activa" },
        { href: "#iphone", label: "En iPhone" },
        { href: "#lista", label: "Lista antes de salir" },
        { href: "#pin", label: "Por qué se pide el PIN" },
        { href: "#limites", label: "Qué no cubre" },
      ]}
      faq={faq}
      links={[
        { href: PIXEL_URL, label: "Google: Modo de reparación en Pixel", note: "Requisitos y cómo salir del modo." },
        { href: SAMSUNG_URL, label: "Samsung Argentina: Modo mantenimiento", note: "Modelos compatibles y pasos." },
        { href: APPLE_URL, label: "Apple: preparar el iPhone para el servicio técnico", note: "Copia, Wallet y Encontrar." },
        { href: BACKUP_IPHONE, label: "Apple: cómo hacer una copia del iPhone", note: "En iCloud o en una computadora." },
        { href: BACKUP_ANDROID, label: "Google: copia de seguridad en Android", note: "Se guarda en tu Cuenta de Google." },
        { href: "https://www.samsung.com/ar/apps/smart-switch/", label: "Samsung: Smart Switch", note: "Copia a una computadora o a una memoria." },
        { href: BACKUP_WHATSAPP, label: "WhatsApp: copia de seguridad de los chats", note: "Ajustes > Chats > Copia de seguridad." },
      ]}
      sources={[
        { href: PIXEL_URL, label: "Google: Modo de reparación en teléfonos Pixel" },
        { href: SAMSUNG_URL, label: "Samsung Argentina: cómo usar el Modo mantenimiento (7 de octubre de 2026)" },
        { href: APPLE_URL, label: "Apple: preparar el iPhone para el servicio técnico (18 de noviembre de 2026)" },
        { href: "https://support.apple.com/es-lamr/120340", label: "Apple: Protección del dispositivo en caso de robo" },
      ]}
      related={[
        { href: "/presupuesto-reparacion", label: "Presupuesto de reparación" },
        { href: "/sucursales", label: "Sucursales de Recoleta y Belgrano" },
        { href: "/guias/celular-mojado-que-hacer", label: "Celular mojado: qué hacer" },
        { href: "/guias/reparar-celular-o-comprar-otro", label: "Reparar o comprar otro celular" },
        { href: "/guias/reparacion-samsung-buenos-aires", label: "Reparación de Samsung: precios por modelo" },
        { href: "/guias/reparacion-google-pixel-buenos-aires", label: "Reparación de Google Pixel: precios por modelo" },
      ]}
    >
      <GuideSection id="tu-marca" title="¿Qué tiene tu marca?" icon={<BsShieldLock />}>
        <p>No todas las marcas resolvieron lo mismo. Elegí la tuya.</p>
        <ChoiceAdvisor title="Elegí tu celular" legend="Marca" name="modo-marca" options={BRANDS} />
        <DataBand label="Páginas de soporte de cada marca · Leídas el 1 de diciembre de 2026" title="Qué esconde y dónde se activa">
          <BandTable
            caption="Modo de reparación por marca"
            columns={["Marca", "Cómo se llama", "Dónde está"]}
            rows={[
              ["Google Pixel", "Modo de reparación", "Configuración > Sistema"],
              ["Samsung Galaxy", "Modo mantenimiento", "Ajustes > Cuidado del dispositivo"],
              ["iPhone", "No tiene", "Se prepara desde la app Encontrar"],
              ["Motorola y Xiaomi", "Sin página oficial", "Copia de seguridad y consulta al taller"],
            ]}
          />
        </DataBand>
      </GuideSection>

      <GuideSection id="activar" title="¿Cómo se activa en Pixel y en Samsung?" icon={<BsGear />}>
        <IconSteps steps={[
          { icon: <BsCloudUpload />, title: "Hacé la copia primero", text: <p>Google y Samsung la piden aunque uses el modo. Tenés los enlaces <a href="#enlaces-utiles">más abajo</a>.</p> },
          { icon: <BsGear />, title: "Entrá al menú", text: <p>En Pixel: Configuración &gt; Sistema &gt; Modo de reparación. En Samsung: Ajustes &gt; Cuidado del dispositivo &gt; Modo mantenimiento. Samsung pide tener un bloqueo de pantalla configurado.</p> },
          { icon: <BsArrowRepeat />, title: "Activá y reiniciá", text: <p>El teléfono arranca en un perfil separado. En Samsung quedan solo las apps que vinieron de fábrica.</p> },
          { icon: <BsEyeSlash />, title: "Entregalo así", text: <p>El técnico puede usar las funciones principales. En Samsung no aparecen fotos, videos, contactos, llamadas, mensajes ni chats.</p> },
          { icon: <BsShieldLock />, title: "Salí con tu clave", text: <p>Al retirarlo, salí del modo. En Pixel, desde el mismo menú o la notificación; en Samsung, desde el panel rápido. Los dos piden tu PIN, patrón o contraseña.</p> },
        ]} />
        <p>Google aclara que lo que se haga dentro del modo se borra al salir.</p>
      </GuideSection>

      <GuideSection id="iphone" title="¿Y en iPhone?" icon={<BsApple />}>
        <p>Apple no ofrece un modo que esconda tus datos. Lo que pide es dejar el equipo listo para que se pueda reparar.</p>
        <p>Con iOS 27, según la página de soporte de Apple, se hace desde la app Encontrar: elegís el dispositivo, tocás «Más» y activás «Listo para repararse o canjearse». Pide la contraseña de tu cuenta de Apple. Se desactiva sola cuando el servicio marca la reparación como terminada.</p>
        <p>Con iOS 26 o anterior, el paso es desactivar Encontrar en Configuración &gt; [tu nombre] &gt; Encontrar. Apple avisa que quizá no pueda reparar un equipo que la tenga activa.</p>
        <p>Acá aparece una traba que conviene resolver antes de salir. Con la Protección del dispositivo en caso de robo activada, Encontrar no se puede apagar. Y desactivar esa protección fuera de una ubicación conocida exige una espera de una hora. Hacelo en tu casa: Configuración &gt; Face ID y código &gt; Protección del dispositivo en caso de robo.</p>
        <p>Si hay que desbloquear el iPhone para probarlo, Apple recomienda quedarte presente mientras el técnico tenga acceso al equipo.</p>
      </GuideSection>

      <GuideSection id="lista" title="¿Qué hacer antes de salir de tu casa?" icon={<BsListCheck />}>
        <GuideChecklist
          title="Antes de dejar el celular"
          items={[
            { icon: <BsCloudUpload />, title: "Copia de seguridad", detail: <>En <a href={BACKUP_IPHONE} rel="noopener noreferrer">iPhone</a> o en <a href={BACKUP_ANDROID} rel="noopener noreferrer">Android</a>. Comprobá la fecha de la última copia.</> },
            { icon: <BsWhatsapp />, title: "Copia de WhatsApp", detail: <>Va aparte: <a href={BACKUP_WHATSAPP} rel="noopener noreferrer">Ajustes &gt; Chats &gt; Copia de seguridad</a>.</> },
            { icon: <BsArrowRepeat />, title: "Sistema actualizado", detail: <>Google pide actualizar antes de activar el Modo de reparación.</> },
            { icon: <BsShieldLock />, title: "Modo de reparación o Encontrar", detail: <>Pixel y Samsung: activá el modo. iPhone: prepará Encontrar según tu versión de iOS.</> },
            { icon: <BsWallet2 />, title: "Tarjetas de pago", detail: <>En iPhone, Apple pide quitar las tarjetas de Wallet antes de entregar el equipo.</> },
            { icon: <BsFileEarmarkText />, title: "Orden de ingreso", detail: <>Al dejarlo, pedí la orden con el modelo, el IMEI y la falla anotados. Guardala hasta retirarlo.</> },
          ]}
        />
      </GuideSection>

      <GuideSection id="pin" title="¿Por qué un taller pide el PIN?" icon={<BsShieldLock />}>
        <p>Para probar el equipo antes de devolverlo. En Team Celular lo pedimos para revisar todas las funciones: táctil, parlantes, colores de la pantalla, micrófonos, señal y carga. Es la forma de comprobar que todo funciona antes de entregártelo.</p>
        <p>Si tu celular es un Pixel o un Samsung, activá el modo antes de traerlo. Google y Samsung lo pensaron para eso: el técnico usa las funciones principales y tus datos quedan fuera de la vista.</p>
        <p>En iPhone y en las demás marcas no hay un modo equivalente. Ahí lo que te cubre es la copia de seguridad.</p>
      </GuideSection>

      <GuideSection id="limites" title="¿Qué no cubre el modo de reparación?" icon={<BsEyeSlash />}>
        <p>No protege contra la pérdida de datos. Google lo dice así: si hay que reemplazar el almacenamiento, el técnico borra todo aunque el modo esté activo. Samsung avisa que el servicio técnico podría borrar los datos durante la reparación.</p>
        <p>Tampoco sirve si el teléfono no prende o la pantalla no responde: no hay forma de activarlo. En ese caso lo único que te cubre es la copia que ya tenías.</p>
        <figure className="space-y-3">
          <Image src="/images/taller/pixel-6-pro-cambio-bateria.webp" alt="Google Pixel 6 Pro abierto en la mesa del taller, con la pantalla levantada y la batería vieja retirada" width={1200} height={1296} sizes="(max-width: 767px) calc(100vw - 32px), 480px" className="h-auto w-full max-w-[480px] rounded-xl" />
          <figcaption className="text-sm text-tc-ash">Cambio de batería de un Pixel 6 Pro en nuestro taller. Un arreglo así se hace con el equipo apagado.</figcaption>
        </figure>
        <ShopNote title="Antes de traerlo a Team Celular">
          <p>Contanos marca, modelo y falla. {BUDGET_RESPONSE_MESSAGE}</p>
          <p>Al recibirlo te pedimos el PIN para probar táctil, parlantes, pantalla, micrófonos, señal y carga. Atendemos en Paraguay 2451, Recoleta, y Amenábar 2032, Belgrano. Pedí el <Link href="/presupuesto-reparacion#solicitar-presupuesto">presupuesto</Link> antes de venir.</p>
        </ShopNote>
      </GuideSection>
    </InfoGuidePage>
  );
}
