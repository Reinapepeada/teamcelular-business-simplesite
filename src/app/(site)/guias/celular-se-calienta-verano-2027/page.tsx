import Link from "next/link";
import { BsArrowRepeat, BsBatteryFull, BsCarFront, BsExclamationOctagon, BsLightningCharge, BsPlug, BsSun, BsThermometerHigh } from "react-icons/bs";
import InfoGuidePage, { DataBand, GuideSection, ShopNote } from "@/components/seo/InfoGuidePage";
import BandTable from "@/components/guides/BandTable";
import { IconSteps } from "@/components/guides/GuideVisuals";
import { REVIEW_COST_MESSAGE } from "@/lib/copyStandards";
import { INFO_GUIDES, infoGuide, infoGuideMetadata } from "@/lib/infoGuides";
import { BATTERY_PRICE_FLOOR, CHARGING_PORT_CLEANING_PRICE, formatArsPrice } from "@/lib/repairPrices";

const guide = infoGuide("calor");

export const metadata = infoGuideMetadata(guide);

const faq = [
  { question: "¿A qué temperatura deja de funcionar un celular?", answer: "Apple y Samsung indican usarlo con temperatura ambiente de 0 a 35 °C. Apple fija de -20 a 45 °C para guardarlo apagado. Por encima de eso el equipo limita funciones o se apaga para protegerse." },
  { question: "¿Es normal que el celular se caliente después de actualizar?", answer: "Sí, durante unos días. Apple explica que después de una actualización siguen tareas en segundo plano que pueden afectar la batería y la temperatura, y aconseja esperar. Samsung también nombra las actualizaciones entre las causas de calor." },
  { question: "¿Por qué mi iPhone dice que necesita enfriarse?", answer: "Porque pasó su temperatura de uso. Mientras se enfría puede apagar la pantalla, cargar más lento o dejar de cargar y desactivar el flash. Las llamadas de emergencia siguen funcionando." },
  { question: "¿Una batería hinchada es peligrosa?", answer: "Google dice que la hinchazón sola no es un riesgo de seguridad, pero puede levantar la pantalla. Pide no presionar ni abrir el equipo y dejar de usarlo hasta reparar. Apple indica que solo un técnico capacitado debe cambiar la batería." },
  { question: "¿Puedo poner el celular en la heladera para enfriarlo?", answer: "Ningún fabricante lo recomienda. Lo que indican Apple, Samsung y Google es sacarlo del sol, dejar de cargarlo, cerrar lo que esté usando y esperar en un lugar ventilado." },
];

export default function PhoneHeatGuide() {
  return (
    <InfoGuidePage
      guide={guide}
      eyebrow="Fallas · Verano en Buenos Aires"
      lead={<>
        <p>Un celular se calienta por tres motivos: el ambiente, lo que le pedís y una pieza que falla. Apple y Samsung indican usarlo entre 0 y 35 °C, y en el verano porteño el sol directo o un auto estacionado pueden pasar ese límite.</p>
        <p>Si se calienta en reposo, sin cargar y a la sombra, hacelo revisar.</p>
      </>}
      keyPoints={[
        "Después de una actualización calienta unos días: Apple dice que es normal.",
        "Si la pantalla se levanta o la tapa se separa, dejá de usarlo y de cargarlo.",
        "Un pin de carga con pelusa o un cable dañado también calientan, según Samsung.",
      ]}
      toc={[
        { href: "#limites", label: "Hasta qué temperatura" },
        { href: "#causas", label: "Por qué se calienta" },
        { href: "#que-hacer", label: "Qué hacer" },
        { href: "#peligro", label: "Cuándo es peligroso" },
      ]}
      faq={faq}
      sources={[
        { href: "https://support.apple.com/es-lamr/118431", label: "Apple: temperatura de uso del iPhone y avisos de calor (19 de mayo de 2026)" },
        { href: "https://www.apple.com/la/batteries/maximizing-performance/", label: "Apple: temperatura ideal y carga limitada al 80 % con calor" },
        { href: "https://support.apple.com/es-lamr/120745", label: "Apple: batería y temperatura después de actualizar (25 de octubre de 2026)" },
        { href: "https://support.apple.com/es-lamr/guide/iphone/iph301fc905/ios", label: "Apple: información de seguridad del iPhone" },
        { href: "https://www.samsung.com/mx/support/mobile-devices/keep-your-galaxy-device-at-its-normal-operating-temperature/", label: "Samsung México: temperatura de uso de los Galaxy (11 de septiembre de 2025)" },
        { href: "https://www.samsung.com/co/support/mobile-devices/how-to-prevent-the-overheating-of-your-galaxy-device/", label: "Samsung Colombia: cómo evitar el sobrecalentamiento (6 de agosto de 2026)" },
        { href: "https://www.samsung.com/cl/support/mobile-devices/what-to-do-when-your-phone-heats-up/", label: "Samsung Chile: qué hacer si el teléfono se calienta (6 de noviembre de 2026)" },
        { href: "https://support.google.com/pixelphone/answer/3333708?hl=es-419", label: "Google: si el Pixel se calienta" },
        { href: "https://support.google.com/pixelphone/answer/15738128?hl=es-419", label: "Google: batería hinchada del Pixel" },
      ]}
      related={[
        { href: "/reparaciones/cambio-bateria-caba", label: "Cambio de batería" },
        { href: "/reparaciones/cambio-pin-carga-caba", label: "Cambio de pin de carga" },
        { href: INFO_GUIDES.saludBateria.path, label: "Salud de la batería" },
        { href: INFO_GUIDES.cargaInalambrica.path, label: "Carga inalámbrica Qi2" },
      ]}
    >
      <GuideSection id="limites" title="¿Hasta qué temperatura funciona un celular?" icon={<BsThermometerHigh />}>
        <DataBand label="Datos de Apple, Samsung y Google · Revisado el 8 de diciembre de 2026" title="Qué hace el celular cuando se pasa">
          <BandTable
            caption="Temperatura de uso y reacción ante el calor por marca"
            columns={["Marca", "Temperatura ambiente de uso", "Qué hace si se pasa"]}
            rows={[
              ["iPhone", "0 a 35 °C", "Carga más lento o deja de cargar, baja el brillo, desactiva el flash y avisa «El iPhone necesita enfriarse»"],
              ["Samsung", "0 a 35 °C", "Baja el brillo, pausa la carga, cierra apps y, si sigue, se apaga para evitar daños"],
              ["Google Pixel", "No lo publica en esa página", "Baja la potencia y la carga, desactiva flash y cámara, corta datos y, si sigue, se apaga"],
            ]}
          />
          <p className="text-sm">Apple agrega que guardado apagado aguanta de -20 a 45 °C, y que la temperatura ideal para la batería es de 16 a 22 °C.</p>
        </DataBand>
        <p>Apple, Samsung y Google piden lo mismo: no dejar el celular dentro de un auto estacionado al sol. Ahí adentro la temperatura supera fácil esos rangos.</p>
      </GuideSection>

      <GuideSection id="causas" title="¿Por qué se calienta?">
        <IconSteps numbered={false} steps={[
          { icon: <BsSun />, title: "El ambiente", text: <p>Sol directo, el tablero del auto o una funda gruesa mientras carga. Apple recomienda sacar ciertas fundas para cargar.</p> },
          { icon: <BsArrowRepeat />, title: "Una actualización o un equipo recién configurado", text: <p>Después de actualizar, restaurar una copia o configurar el equipo, sigue trabajando en segundo plano. Apple aconseja esperar unos días.</p> },
          { icon: <BsLightningCharge />, title: "Lo que le pedís", text: <p>Juegos, video, compartir datos, descargas grandes y carga inalámbrica, según Apple y Google.</p> },
          { icon: <BsPlug />, title: "El cable o el pin de carga", text: <p>Samsung nombra cables USB dañados y el puerto con líquido, polvo o partículas de metal. En carga inalámbrica, sacá lo que tenga metal o imanes.</p> },
        ]} />
      </GuideSection>

      <GuideSection id="que-hacer" title="¿Qué hacés cuando se calienta?">
        <IconSteps steps={[
          { icon: <BsPlug />, title: "Desenchufalo", text: <p>Si estaba cargando, cortá la carga y sacale la funda.</p> },
          { icon: <BsCarFront />, title: "Sacalo del sol y del auto", text: <p>Dejalo sobre una mesa, en un lugar ventilado. Apple pide no taparlo ni dormir con el celular o el cargador debajo de la almohada.</p> },
          { icon: <BsArrowRepeat />, title: "Cerrá lo que estés usando", text: <p>Juegos, cámara, navegación o compartir datos. Si acabás de actualizar, dale unos días.</p> },
        ]} />
        <p>Si en reposo, sin cargar y a la sombra sigue caliente, el calor no viene de afuera. Ahí conviene revisarlo.</p>
      </GuideSection>

      <GuideSection id="peligro" title="¿Cuándo el calor es peligroso?" icon={<BsExclamationOctagon />}>
        <p>Cuando la batería se hincha. Se nota porque la pantalla se levanta de un costado o la tapa trasera se separa. Google indica no presionar ni abrir el equipo y dejar de usarlo. Apple dice que solo un técnico capacitado debe cambiar la batería, porque una mala reparación puede causar sobrecalentamiento o un incendio.</p>
        <IconSteps numbered={false} steps={[
          { icon: <BsBatteryFull />, title: "Batería hinchada o que se descarga rápido", text: <p>El <Link href="/reparaciones/cambio-bateria-caba">cambio de batería</Link> arranca en {formatArsPrice(BATTERY_PRICE_FLOOR)}. Antes, podés mirar su estado en <Link href={INFO_GUIDES.saludBateria.path}>cómo ver la salud de la batería</Link>.</p> },
          { icon: <BsPlug />, title: "Calienta solo al cargar, con cualquier cable", text: <p>Revisamos el pin. La limpieza con microscopio cuesta de {formatArsPrice(CHARGING_PORT_CLEANING_PRICE.from)} a {formatArsPrice(CHARGING_PORT_CLEANING_PRICE.to)}; si está dañado, cotizamos el <Link href="/reparaciones/cambio-pin-carga-caba">cambio de pin de carga</Link>.</p> },
        ]} />
        <ShopNote title="Traelo apagado si está hinchado">
          <p>No lo cargues para el viaje. Contanos marca, modelo y qué notaste. {REVIEW_COST_MESSAGE}</p>
        </ShopNote>
      </GuideSection>
    </InfoGuidePage>
  );
}
