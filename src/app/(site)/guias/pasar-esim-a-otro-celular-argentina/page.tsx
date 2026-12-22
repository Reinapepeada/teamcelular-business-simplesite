import Link from "next/link";
import { BsApple, BsArrowLeftRight, BsBuilding, BsPhone, BsQrCode, BsSim, BsTools } from "react-icons/bs";
import InfoGuidePage, { DataBand, GuideSection, ShopNote } from "@/components/seo/InfoGuidePage";
import BandTable from "@/components/guides/BandTable";
import ChoiceAdvisor, { type AdvisorOption } from "@/components/guides/ChoiceAdvisor";
import { FlowDiagram } from "@/components/guides/GuideVisuals";
import { REVIEW_COST_MESSAGE } from "@/lib/copyStandards";
import { INFO_GUIDES, infoGuide, infoGuideMetadata } from "@/lib/infoGuides";
import { PLACA_REVISION_PRICE, formatArsPrice } from "@/lib/repairPrices";

const guide = infoGuide("esim");
const CLARO_URL = "https://asistencia.claro.com.ar/asistencia/servicios-en-tu-celu/chip-y-esim/como-pido-una-esim";
const MOVISTAR_URL = "https://ayuda.movistar.com.ar/pregunta/como-activar-una-esim.html";
const APPLE_ESIM = "https://support.apple.com/es-lamr/118669";
const GOOGLE_ESIM = "https://support.google.com/pixelphone/answer/16115951?hl=es-419";
const SAMSUNG_ESIM = "https://www.samsung.com/latin/support/mobile-devices/galaxy-esim-and-supported-network-carriers/";

export const metadata = infoGuideMetadata(guide);

const CASES: AdvisorOption[] = [
  { label: "Cambio de celular y el viejo anda", heading: "Pedí la eSIM nueva antes de borrar el viejo", body: "Movistar valida el pedido con un enlace que llega por SMS a tu línea. Hacé el trámite con el celular viejo todavía encendido y borralo después." },
  { label: "El viejo no prende", heading: "Trámite con el operador, con tu DNI", body: "No hay nada que pasar: la eSIM quedó en un equipo que no enciende. En Claro se pide por la app Mi Claro o en una sucursal. En Movistar, por la app Mi Movistar; si no podés validar por SMS, consultá en un local. En Personal, en una oficina comercial." },
  { label: "Lo dejo en reparación", heading: "La línea se queda en el equipo", body: "Si necesitás el número esos días, tenés que pedir una eSIM para otro celular. Al recuperarlo vas a pedir otra: en Claro y Movistar cada cambio de equipo es un pedido nuevo." },
  { label: "iPhone comprado en EE. UU.", heading: "No tiene bandeja de chip", body: "Los iPhone 14 y posteriores vendidos en Estados Unidos son solo eSIM. Antes de comprar uno, confirmá que tu operador te da la eSIM. Claro, Movistar y Personal figuran con eSIM en la tabla de Apple." },
];

const faq = [
  { question: "¿Puedo pasar mi eSIM de un celular a otro en Argentina?", answer: "En Claro y Movistar hay que pedir una eSIM nueva. Claro lo dice así: si cambiás de equipo es necesario pedir una nueva eSIM. Movistar indica que la eSIM se activa en un solo dispositivo. La transferencia directa entre teléfonos depende del operador y no la encontramos confirmada para Argentina." },
  { question: "¿Cómo paso la eSIM de un iPhone a otro?", answer: "En el iPhone nuevo, entrá a Configuración > Datos celulares > Agregar eSIM y tocá «Transferir de iPhone cercano». Al activarse en el nuevo, la línea deja de funcionar en el anterior. Depende de tu operador: si no lo admite, pedile una eSIM nueva." },
  { question: "¿Cómo paso de eSIM a chip físico?", answer: "Pedile un chip nuevo a tu operador y no borres la eSIM hasta que funcione. Movistar da el chip sin cambiar de número: lo retirás en un kiosco o una tienda, lo ponés en el celular y esperás el SMS para activarlo. Su página no aclara el caso de quien ya usa eSIM, y en Claro y Personal no encontramos los pasos: consultalo antes." },
  { question: "¿Pierdo la eSIM si restablezco el celular?", answer: "No necesariamente. Claro indica que si solo reseteaste el equipo, la eSIM se mantiene. En iPhone, al borrar el teléfono hay una opción que conserva los planes de datos y otra que los borra. Si la borrás, hay que pedirle otra al operador." },
  { question: "¿Cuánto tarda Movistar en mandar la eSIM?", answer: "El código QR llega por correo en menos de 24 horas hábiles. El pedido se hace desde la app Mi Movistar, lo tiene que hacer el titular con su DNI y hay que estar en Argentina." },
  { question: "¿Los iPhone que se venden en Argentina traen bandeja para chip?", answer: "La ficha de Apple para Latinoamérica del iPhone 17 indica doble SIM con nano-SIM y eSIM. Los iPhone Air y Duo son solo eSIM en todos los países. Los comprados en Estados Unidos son solo eSIM desde el iPhone 14." },
  { question: "¿Qué pasa con la eSIM si me cambian la placa del celular?", answer: "No encontramos una explicación oficial para ese caso. Apple sí avisa que, si la eSIM se borra durante un diagnóstico, hay que conseguir una nueva. Contá con que vas a tener que pedírsela al operador." },
];

export default function EsimGuide() {
  return (
    <InfoGuidePage
      guide={guide}
      eyebrow="Línea · Cambio de equipo y reparación"
      lead={<>
        <p>En Argentina, cambiar de celular con eSIM casi siempre significa pedirle una nueva al operador. Claro lo dice sin vueltas: si cambiás de equipo, necesitás otra eSIM. Movistar la activa en un solo dispositivo.</p>
        <p>Entre dos iPhone podés probar primero «Transferir de iPhone cercano», que depende del operador. Si no aparece, hacé el trámite desde la app, con tu DNI y antes de quedarte sin el celular viejo.</p>
      </>}
      keyPoints={[
        "Claro: app Mi Claro > Mi SIM > eSIM. El QR aparece en pantalla y llega por correo.",
        "Movistar: app Mi Movistar. El QR llega por correo en menos de 24 horas hábiles.",
        "Los iPhone comprados en Estados Unidos son solo eSIM desde el iPhone 14.",
      ]}
      toc={[
        { href: "#tu-caso", label: "Tu caso" },
        { href: "#operadores", label: "Por operador" },
        { href: "#entre-telefonos", label: "Pasarla entre teléfonos" },
        { href: "#solo-esim", label: "Equipos solo eSIM" },
        { href: "#reparacion", label: "Si va a reparación" },
      ]}
      faq={faq}
      links={[
        { href: CLARO_URL, label: "Claro: cómo pedir una eSIM", note: "Pasos en la app Mi Claro y requisitos." },
        { href: MOVISTAR_URL, label: "Movistar: cómo activar una eSIM", note: "Pedido desde la app Mi Movistar." },
        { href: APPLE_ESIM, label: "Apple: configurar una eSIM en el iPhone", note: "Transferir desde otro iPhone o convertir el chip físico." },
        { href: GOOGLE_ESIM, label: "Google: transferir una SIM en Pixel", note: "Requisitos entre teléfonos Android." },
        { href: SAMSUNG_ESIM, label: "Samsung: eSIM y operadores compatibles", note: "Lista por país." },
      ]}
      sources={[
        { href: CLARO_URL, label: "Claro Argentina: cómo pido una eSIM" },
        { href: "https://asistencia.claro.com.ar/asistencia/servicios-en-tu-celu/chip-y-esim/cuando-tengo-que-volver-a-instalar-la-esim", label: "Claro Argentina: cuándo hay que volver a instalar la eSIM" },
        { href: MOVISTAR_URL, label: "Movistar Argentina: cómo activar una eSIM" },
        { href: "https://www.movistar.com.ar/ayuda/pedir-nuevo-chip", label: "Movistar Argentina: pedir un chip nuevo" },
        { href: "https://support.apple.com/es-lamr/HT204041", label: "Apple: operadores compatibles en Latinoamérica (19 de mayo de 2026)" },
        { href: APPLE_ESIM, label: "Apple: acerca de la eSIM en el iPhone (24 de octubre de 2026)" },
        { href: "https://www.apple.com/la/iphone-17/specs/", label: "Apple Latinoamérica: especificaciones del iPhone 17" },
        { href: GOOGLE_ESIM, label: "Google: transferir una SIM a un Pixel" },
        { href: SAMSUNG_ESIM, label: "Samsung: eSIM en Galaxy (19 de septiembre de 2026)" },
      ]}
      related={[
        { href: INFO_GUIDES.comprarUsado.path, label: "Comprar un celular usado o importado" },
        { href: INFO_GUIDES.modoReparacion.path, label: "Dejar el celular en el taller sin dar la clave" },
        { href: "/reparaciones/reparacion-placa-caba", label: "Reparación de placa en CABA" },
        { href: "/presupuesto-reparacion", label: "Presupuesto de reparación" },
      ]}
    >
      <GuideSection id="tu-caso" title="¿Cuál es tu caso?" icon={<BsSim />}>
        <p>La eSIM es un chip que ya viene soldado en el teléfono. Lo que se instala es el perfil de tu línea, que el operador entrega con un código QR.</p>
        <FlowDiagram
          nodes={[
            { icon: <BsBuilding />, title: "Operador", text: "Pedido por app o en sucursal, con DNI" },
            { icon: <BsQrCode />, title: "Código QR", text: "Llega a la pantalla o al correo" },
            { icon: <BsPhone />, title: "Celular nuevo", text: "Lo escaneás con wifi y queda la línea" },
          ]}
          caption="Recorrido de una eSIM nueva en Claro y Movistar. Es un esquema, no una captura."
        />
        <ChoiceAdvisor title="Elegí tu situación" legend="Qué te pasa" name="esim-caso" options={CASES} />
      </GuideSection>

      <GuideSection id="operadores" title="¿Cómo se pide en cada operador?" icon={<BsBuilding />}>
        <DataBand label="Sitios de ayuda de cada operador · Leídos el 1 de diciembre de 2026" title="El trámite, operador por operador">
          <BandTable
            caption="Cómo pedir una eSIM en Claro, Movistar y Personal"
            columns={["Operador", "Dónde", "Qué pide"]}
            rows={[
              ["Claro", "App Mi Claro > Mi SIM > eSIM, o sucursal", "IMEI del equipo, DNI y una selfie. Wifi y 50 % de batería"],
              ["Movistar", "App Mi Movistar > Cuenta > Línea Móvil > Pedido de eSIM", "Ser titular, DNI, validar un enlace por SMS y estar en Argentina"],
              ["Personal", "Oficina comercial o su app", "DNI del titular y el equipo liberado. Confirmá los pasos con el operador"],
            ]}
          />
          <p className="text-sm">Ninguna de las páginas leídas informa un costo para la eSIM. Movistar aclara que el chip físico puede tenerlo. El sitio de Personal no se pudo leer: su fila es genérica.</p>
        </DataBand>
        <p>En Claro el QR aparece en la pantalla y además llega por correo. En Movistar llega solo por correo, en menos de 24 horas hábiles, y pasás del chip físico a la eSIM con el mismo número. Si tu equipo ya tiene una eSIM asociada, Movistar pide borrarla antes de instalar la nueva.</p>
        <p>Por <Link href={INFO_GUIDES.celularPerdido.path}>robo o pérdida</Link> cambia el camino. Claro manda a una sucursal cuando la línea está suspendida. Movistar indica bloquear la línea llamando al *611 y pedir la eSIM por la app.</p>
      </GuideSection>

      <GuideSection id="entre-telefonos" title="¿Se puede pasar directo de un teléfono a otro?" icon={<BsArrowLeftRight />}>
        <p>La función existe, pero depende del operador. Apple la llama transferencia rápida y la condiciona con una frase: «si tu operador admite la transferencia rápida de eSIM». La tabla de operadores de Apple para Argentina lista eSIM en Claro, Movistar y Personal, y no dice nada sobre la transferencia.</p>
        <p>Si querés probar en iPhone, los dos equipos tienen que tener iOS 18.4 o posterior, Bluetooth y la misma cuenta de Apple. La opción está en Configuración &gt; Datos celulares &gt; Agregar eSIM &gt; «Transferir de iPhone cercano». En el mismo menú, «Convertir en eSIM» pasa un chip físico a eSIM, también sujeto al operador.</p>
        <p>En Android el camino es Internet y redes &gt; Tarjetas SIM &gt; Agregar SIM &gt; Transferir una SIM desde otro dispositivo. Samsung publica la lista de países con transferencia entre Galaxy, y Argentina aparece solo en la de eSIM.</p>
        <p>Si la opción no aparece o falla, pedí la eSIM nueva por la app del operador.</p>
      </GuideSection>

      <GuideSection id="solo-esim" title="¿Qué celulares ya no traen bandeja de chip?" icon={<BsApple />}>
        <p>Los iPhone Air y Duo son solo eSIM en todos los países. El resto depende de dónde se vendió. La ficha de Apple para Latinoamérica del iPhone 17 indica nano-SIM y eSIM. En México y en Estados Unidos, en cambio, son solo eSIM; en Estados Unidos, desde el iPhone 14.</p>
        <p>Eso pesa al comprar un importado. Un iPhone traído de Estados Unidos no tiene dónde poner tu chip. Los Pixel 10 vendidos allá tampoco. Lo repasamos con el resto de los controles en <Link href={INFO_GUIDES.comprarUsado.path}>qué revisar antes de comprar un celular usado o importado</Link>.</p>
        <p>Un iPhone guarda ocho o más eSIM y usa dos líneas a la vez. Para tener dos operadores distintos, el equipo tiene que estar liberado.</p>
      </GuideSection>

      <GuideSection id="reparacion" title="¿Qué pasa con la eSIM si el celular va a reparación?" icon={<BsTools />}>
        <p>La línea se queda adentro. Con un chip físico lo sacabas y lo ponías en otro teléfono; con eSIM no hay nada que sacar. Si el equipo no prende, pedile otra eSIM al operador con tu DNI.</p>
        <p>Si vas a necesitar el número, pedí la eSIM para otro equipo antes de entregarlo. Tené en cuenta que la validación de Movistar llega por SMS a esa misma línea.</p>
        <p>La eSIM está en la placa: un cambio de pantalla, de batería o de pin de carga no la toca. Un restablecimiento puede borrarla si se elige esa opción, y Apple avisa que en ese caso hay que conseguir una nueva.</p>
        <ShopNote title="Si lo traés a Team Celular">
          <p>Avisanos al dejarlo si la línea es eSIM y si necesitás conservarla. {REVIEW_COST_MESSAGE}</p>
          <p>Si no enciende y hay que revisar la placa, esa revisión cuesta {formatArsPrice(PLACA_REVISION_PRICE)}. Se cobra aunque no se repare y se descuenta si se repara. Mirá cómo trabajamos en <Link href="/reparaciones/reparacion-placa-caba">reparación de placa en CABA</Link>, o pedí el <Link href="/presupuesto-reparacion#solicitar-presupuesto">presupuesto</Link> con marca y modelo.</p>
        </ShopNote>
      </GuideSection>
    </InfoGuidePage>
  );
}
