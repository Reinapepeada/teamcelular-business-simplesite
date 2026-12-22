import Image from "next/image";
import Link from "next/link";
import { BsAirplane, BsBatteryHalf, BsBroadcast, BsCloudCheck, BsFileEarmarkText, BsListCheck, BsPersonLock, BsPhone, BsSearch, BsShieldCheck, BsTools } from "react-icons/bs";
import InfoGuidePage, { DataBand, GuideSection, ShopNote } from "@/components/seo/InfoGuidePage";
import BandTable from "@/components/guides/BandTable";
import GuideChecklist from "@/components/guides/GuideChecklist";
import { REVIEW_COST_MESSAGE } from "@/lib/copyStandards";
import { INFO_GUIDES, infoGuide, infoGuideMetadata } from "@/lib/infoGuides";
import { BATTERY_PRICE_FLOOR, formatArsPrice } from "@/lib/repairPrices";

const guide = infoGuide("comprarUsado");
const IMEI_URL = "https://imei.enacom.gob.ar";
const LAW_URL = "https://www.argentina.gob.ar/normativa/nacional/638/actualizacion";

export const metadata = infoGuideMetadata(guide);

const faq = [
  { question: "¿Cómo sé si un celular usado tiene el IMEI bloqueado?", answer: "Marcá *#06# en el teléfono, anotá el IMEI y cargalo en imei.enacom.gob.ar. Si responde «IMEI Válido», el equipo se puede usar. Con «IMEI Bloqueado», ENACOM avisa que no vas a poder usarlo." },
  { question: "¿Qué garantía tiene un celular usado en Argentina?", answer: "Si lo comprás en un comercio, la Ley 24.240 fija una garantía legal de tres meses para bienes muebles usados y de seis meses para los nuevos, contados desde la entrega. La ley se aplica a quien vende de manera profesional, así que una compra a un particular no suele tener esa cobertura." },
  { question: "¿Cómo saber si un iPhone usado está bloqueado por su dueño?", answer: "Un iPhone borrado muestra la pantalla «Hola» en varios idiomas. Si en cambio pide una cuenta y dice «Solo el propietario de este iPhone puede desbloquearlo», tiene el Bloqueo de activación. Apple pide no comprarlo en ese estado." },
  { question: "¿Un celular comprado afuera funciona en Argentina?", answer: "Depende de las bandas. Movistar indica que la frecuencia de 700 MHz es la banda 28 y que sin ella falta cobertura fuera de las ciudades. Buscá las bandas 28 y 4 en la ficha técnica del modelo exacto antes de pagar." },
  { question: "¿La garantía de Apple vale para un iPhone comprado en otro país?", answer: "No siempre. La garantía de Apple para Latinoamérica dice que puede restringir el servicio al país donde se vendió el equipo. La de Samsung Argentina cubre 12 meses, solo dentro del país." },
];

export default function UsedPhoneGuide() {
  return (
    <InfoGuidePage
      guide={guide}
      eyebrow="Compra · Usados e importados"
      lead={<>
        <p>Antes de pagar un celular usado, comprobá tres cosas que después no tienen arreglo: que el IMEI no esté bloqueado, que no tenga la cuenta del dueño anterior y que las piezas sean las que dice el vendedor.</p>
        <p>Las tres se revisan con el equipo en la mano, antes de entregar la plata.</p>
      </>}
      keyPoints={[
        "IMEI: marcá *#06# y cargalo en imei.enacom.gob.ar. Tiene que decir «IMEI Válido».",
        "iPhone: si no muestra la pantalla «Hola», no está borrado. Con Bloqueo de activación, no lo compres.",
        "En un comercio, un usado tiene tres meses de garantía legal.",
      ]}
      toc={[
        { href: "#lista", label: "La lista de 9 puntos" },
        { href: "#cuentas", label: "Cuentas y bloqueos" },
        { href: "#importado", label: "Si es importado" },
        { href: "#por-dentro", label: "Lo que no se ve" },
      ]}
      faq={faq}
      links={[
        { href: IMEI_URL, label: "ENACOM: consulta de IMEI", note: "Dice si el equipo está habilitado o bloqueado." },
        { href: "https://www.icloud.com/find", label: "iCloud: Encontrar", note: "Donde el vendedor elimina el iPhone de su cuenta." },
        { href: "https://checkcoverage.apple.com", label: "Apple: consultar la cobertura", note: "Garantía de un iPhone por número de serie." },
        { href: "https://www.samsung.com/ar/support/warranty/", label: "Samsung Argentina: garantía", note: "Condiciones y alcance dentro del país." },
        { href: "https://www.afip.gob.ar/viajeros/ayuda/franquicia.asp", label: "ARCA: franquicia para viajeros", note: "Montos libres de impuestos al volver del exterior." },
        { href: "https://www.afip.gob.ar/envios-internacionales/courier/importacion/pequenios-envios.asp", label: "ARCA: pequeños envíos por courier", note: "Topes y cantidad de compras por año." },
      ]}
      sources={[
        { href: IMEI_URL, label: "ENACOM: consulta pública de IMEI" },
        { href: "https://support.apple.com/es-lamr/104999", label: "Apple: antes de comprar un iPhone usado (23 de marzo de 2026)" },
        { href: "https://support.apple.com/es-la/102658", label: "Apple: historial de piezas y servicios del iPhone" },
        { href: "https://support.apple.com/es-lamr/108794", label: "Apple: Bloqueo de activación (4 de mayo de 2026)" },
        { href: "https://support.google.com/android/answer/9459346?hl=es-419", label: "Google: protección del dispositivo después de restablecerlo" },
        { href: "https://www.samsung.com/latin/support/mobile-devices/how-do-i-reset-my-phone-factory-settings/", label: "Samsung: restablecer y Bloqueo FRP (10 de noviembre de 2026)" },
        { href: LAW_URL, label: "Ley 24.240 de Defensa del Consumidor, artículo 11" },
        { href: "https://www.argentina.gob.ar/justicia/derechofacil/leysimple/viajes-al-exterior-equipaje", label: "Ley Simple: equipaje en viajes al exterior" },
        { href: "https://ayuda.movistar.com.ar/pregunta/como-se-que-bandas-son-aptas-para-mi-equipo.html", label: "Movistar: bandas aptas para tu equipo" },
        { href: "https://www.boletinoficial.gob.ar/detalleAviso/primera/297052/20231026", label: "ENACOM: resolución 1473/2023, bandas de 5G" },
        { href: "https://www.apple.com/legal/warranty/products/ios-warranty-alac-spanish.html", label: "Apple: garantía limitada para Latinoamérica" },
      ]}
      related={[
        { href: INFO_GUIDES.actualizaciones.path, label: "Hasta cuándo se actualiza tu celular" },
        { href: INFO_GUIDES.asistenteIphone.path, label: "Asistente de reparación de iPhone" },
        { href: "/guias/reparar-celular-o-comprar-otro", label: "Reparar o comprar otro celular" },
        { href: INFO_GUIDES.celularPerdido.path, label: "Celular perdido o robado: cómo bloquearlo" },
        { href: INFO_GUIDES.esim.path, label: "Pasar la eSIM a otro celular" },
        { href: "/presupuesto-reparacion", label: "Presupuesto de reparación" },
        { href: "/guias/reparacion-iphone-buenos-aires#costos-reparacion-iphone", label: "Precios de iPhone por modelo" },
      ]}
    >
      <GuideSection id="lista" title="¿Qué revisar con el celular en la mano?" icon={<BsListCheck />}>
        <p>Andá tildando. El orden importa: los tres primeros puntos descartan un equipo, los demás le ponen precio.</p>
        <GuideChecklist
          title="Antes de pagar"
          items={[
            { icon: <BsShieldCheck />, title: "IMEI habilitado", detail: <>Marcá *#06#, anotá el número y cargalo en <a href={IMEI_URL} rel="noopener noreferrer">imei.enacom.gob.ar</a>. Sirve «IMEI Válido». ENACOM recomienda pedir que la factura incluya ese IMEI.</> },
            { icon: <BsPersonLock />, title: "Sin cuenta del dueño anterior", detail: <>Un iPhone borrado muestra «Hola». Un Android restablecido no tiene que pedir la cuenta de Google anterior. Los detalles están <a href="#cuentas">más abajo</a>.</> },
            {
              icon: <BsTools />,
              title: "Piezas declaradas",
              detail: <>
                <strong>¿Le cambiaron la batería?</strong> Antes de pagar, pedile al vendedor que abra <em>Configuración → General → Información</em> y te muestre el historial de piezas y servicios. Con iOS 15.2 o posterior, podés consultar el historial de la batería en iPhone XR, XS, XS Max, SE de 2.ª y 3.ª generación, en toda la línea iPhone 11 y en los iPhone 12 y posteriores. Si la batería figura como «Desconocida», pedí el comprobante del cambio. Qué significa cada etiqueta lo explica <Link href={INFO_GUIDES.asistenteIphone.path}>la guía del Asistente de reparación</Link>.
              </>,
            },
            { icon: <BsBatteryHalf />, title: "Batería", detail: <>Mirá la condición de la batería y, si el modelo los muestra, los ciclos. Con <Link href={`${INFO_GUIDES.bateria.path}#ciclos`}>esta calculadora</Link> estimás cuánto le queda.</> },
            { icon: <BsCloudCheck />, title: "Parches de seguridad", detail: <>Buscá el modelo en <Link href={`${INFO_GUIDES.actualizaciones.path}#buscador`}>la tabla de actualizaciones</Link>. Si pierde los parches en 2027, tenelo en cuenta al negociar el precio.</> },
            { icon: <BsPhone />, title: "Pantalla y táctil", detail: <>Arrastrá un ícono por toda la pantalla: no tiene que soltarse. Subí el brillo al máximo y buscá manchas o líneas. En Samsung, Xiaomi y Pixel también podés usar los <Link href={INFO_GUIDES.codigos.path}>códigos de prueba</Link>.</> },
            { icon: <BsSearch />, title: "Cámaras, sonido y carga", detail: <>Sacá una foto con cada cámara, grabá un audio, hacé una llamada y enchufalo. En iPhone 14 o posterior podés usar el modo de diagnóstico de Apple.</> },
            { icon: <BsBroadcast />, title: "Bandas, si es importado", detail: <>Buscá las bandas 28 y 4 en la ficha del modelo exacto. Está explicado <a href="#importado">más abajo</a>.</> },
            { icon: <BsFileEarmarkText />, title: "Factura y garantía", detail: <>Pedí comprobante con el IMEI. En un comercio, un usado tiene tres meses de garantía legal.</> },
          ]}
        />
      </GuideSection>

      <GuideSection id="cuentas" title="¿Cómo saber si quedó la cuenta del dueño anterior?" icon={<BsPersonLock />}>
        <p>Un equipo con la cuenta de otra persona puede funcionar sin problemas hasta el día en que se restablece.</p>
        <p>En iPhone, pedí que te lo muestren borrado. Tiene que aparecer la pantalla «Hola» en varios idiomas. Si pide una cuenta y dice «Solo el propietario de este iPhone puede desbloquearlo», tiene el Bloqueo de activación. El vendedor lo quita entrando a icloud.com/find y eligiendo «Eliminar este dispositivo». Apple es directa: no compres un iPhone con el bloqueo activo.</p>
        <p>En Android pasa algo parecido. Después de restablecerlo, un equipo protegido pide el desbloqueo de pantalla o la contraseña de la cuenta de Google que tenía. Sin eso, Google avisa que no se puede usar. Samsung lo llama Bloqueo FRP y pide quitar la cuenta antes de restablecer.</p>
        <p>Nosotros no quitamos estos bloqueos. No hacemos desbloqueos ni trabajos sobre cuentas, así que revisalo antes de pagar.</p>
      </GuideSection>

      <GuideSection id="importado" title="¿Qué cambia si el celular es importado?" icon={<BsAirplane />}>
        <p>Dos cosas: las bandas y la garantía.</p>
        <DataBand label="Redes móviles en Argentina" title="Bandas que conviene encontrar en la ficha técnica">
          <BandTable
            caption="Bandas de red móvil a buscar en un celular importado"
            columns={["Red", "Qué buscar", "Fuente"]}
            rows={[
              ["4G", "Banda 28 (700 MHz)", "Movistar: sin ella falta cobertura en zonas rurales"],
              ["4G", "Banda 4 (2100 MHz)", "Movistar"],
              ["5G", "3,3 a 3,6 GHz, que las fichas listan como n78", "ENACOM, resolución 1473/2023; Claro"],
            ]}
          />
          <p className="text-sm">No pudimos leer la página de bandas de Personal. Confirmá con tu operador antes de comprar un modelo que no se vende en el país.</p>
        </DataBand>
        <p>La garantía no viaja con el equipo. La de Apple para Latinoamérica dice que puede restringir el servicio al país donde se vendió. La de Samsung Argentina cubre 12 meses y solo dentro del territorio argentino.</p>
        <p>Si lo traés vos, ARCA informa una franquicia de 500 dólares por vía aérea o marítima, más otros 500 en free shop. La guía oficial Ley Simple agrega que podés ingresar un celular sin pagar aranceles. Por courier, el tope es de 3.000 dólares por envío, hasta tres unidades iguales y cinco compras por año.</p>
      </GuideSection>

      <GuideSection id="por-dentro" title="¿Qué no se ve con el equipo cerrado?" icon={<BsSearch />}>
        <figure className="space-y-3">
          <Image src="/images/guias/fpc/conector-en-placa.webp" alt="Conector soldado sobre la placa de un celular, visto con el microscopio del taller." width={1440} height={1080} sizes="(max-width: 767px) calc(100vw - 32px), 760px" className="h-auto w-full rounded-xl" />
          <figcaption className="text-sm text-tc-ash">La placa de un celular en el microscopio de nuestro taller. Un golpe o el contacto con líquido pueden dejar rastros acá adentro que la carcasa no muestra.</figcaption>
        </figure>
        <p>Una carcasa prolija no cuenta la historia del equipo. Un arreglo anterior, un golpe o una mojadura pueden aparecer semanas después como una falla de carga o un apagado repentino.</p>
        <ShopNote title="Si ya lo compraste y algo no cierra">
          <p>Traelo con todo lo que sepas del equipo. {REVIEW_COST_MESSAGE}</p>
          <p>Si lo único flojo es la autonomía, el cambio de batería arranca en {formatArsPrice(BATTERY_PRICE_FLOOR)}. Pedí el <Link href="/presupuesto-reparacion#solicitar-presupuesto">presupuesto</Link> con marca y modelo.</p>
        </ShopNote>
        <p>Si compraste en un comercio y la falla aparece dentro de los tres meses, reclamá primero la <a href={LAW_URL} rel="noopener noreferrer">garantía legal</a>.</p>
      </GuideSection>
    </InfoGuidePage>
  );
}
