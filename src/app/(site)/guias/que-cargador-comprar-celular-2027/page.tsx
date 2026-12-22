import Link from "next/link";
import InfoGuidePage, { DataBand, GuideSection, ShopNote } from "@/components/seo/InfoGuidePage";
import BandTable from "@/components/guides/BandTable";
import ChargerPicker from "@/components/guides/ChargerPicker";
import { CHARGER_ROWS } from "@/lib/chargerData";
import { INFO_GUIDES, infoGuide, infoGuideMetadata } from "@/lib/infoGuides";
import { CHARGING_PORT_CLEANING_PRICE, CHARGING_PORT_PRICE, formatArsPrice } from "@/lib/repairPrices";

const guide = infoGuide("cargador");

export const metadata = infoGuideMetadata(guide);

const faq = [
  { question: "¿Qué cargador necesita un iPhone 17?", answer: "Uno USB-C de 40 W o más. Con ese cargador, Apple informa 50 % de batería en unos 20 minutos para el iPhone 17, el 17 Pro y el 17 Pro Max. El iPhone Air y el 17e piden 20 W o más y llegan al 50 % en unos 30 minutos. Ninguno trae cargador en la caja: viene el cable." },
  { question: "¿Qué significa PPS en un cargador?", answer: "Es una función del estándar USB Power Delivery que le permite al cargador ajustar la tensión en pasos de 20 milivoltios. Samsung la exige para su carga súper rápida: avisa que puede no activarse si el cargador no tiene PPS." },
  { question: "¿Cómo se llama la ficha chica del cargador?", answer: "Si es ovalada y entra de los dos lados, es USB-C, la que usan los Android actuales y los iPhone desde el 15. Si tiene un lado más angosto y entra de una sola manera, es micro-USB, la de los Android más viejos. La de los iPhone 14 y anteriores se llama Lightning." },
  { question: "¿Un cargador de más vatios daña el celular?", answer: "No. El celular y el cargador acuerdan la potencia antes de empezar, y el celular toma solo la que acepta. Samsung lo dice de su cargador de 60 W: los Galaxy anteriores cargan a su velocidad máxima." },
  { question: "¿Los Motorola vienen con cargador?", answer: "Los que Motorola vende en Argentina, sí. Las fichas oficiales del moto g67 y del g77 listan un cargador de 33 W, la del edge 70 uno de 68 W y la del edge 70 pro uno de 90 W." },
  { question: "¿Por qué mi celular carga lento con un cargador rápido?", answer: "Revisá primero el cable y después el pin de carga. Si el cargador no tiene PPS, un Samsung no activa la carga súper rápida. Y si el cable entra flojo, muchas veces hay pelusa compactada al fondo del pin, que se resuelve con una limpieza." },
];

export default function ChargerGuide() {
  return (
    <InfoGuidePage
      guide={guide}
      eyebrow="Accesorios · Carga por cable"
      lead={<>
        <p>Si tu celular vino sin cargador, casi siempre alcanza uno USB-C de 45 W que diga PD y PPS en la etiqueta. Les sirve a los Galaxy A y S de 25 y 45 W, al Redmi Note 15 Pro y a los iPhone 17.</p>
        <p>Dos modelos piden más: el Galaxy S26 Ultra y el iPhone 18 Pro llegan a 60 W.</p>
      </>}
      keyPoints={[
        "Los iPhone y los Galaxy de la tabla vienen sin cargador. Los Motorola que se venden en Argentina lo traen.",
        "En un Samsung, sin PPS no hay carga súper rápida, aunque el cargador tenga los vatios.",
        "Un cargador de más vatios no daña el celular: toma solo lo que acepta.",
      ]}
      toc={[
        { href: "#buscador", label: "Buscá tu modelo" },
        { href: "#etiqueta", label: "Cómo leer la etiqueta" },
        { href: "#cable", label: "El cable" },
        { href: "#carga-lento", label: "Si carga lento" },
      ]}
      faq={faq}
      sources={[
        { href: "https://support.apple.com/en-us/102574", label: "Apple: carga rápida del iPhone (actualizado el 22 de octubre de 2026)" },
        { href: "https://news.samsung.com/global/samsung-unveils-galaxy-s26-series-the-most-intuitive-galaxy-ai-phone-yet", label: "Samsung Newsroom: Galaxy S26 (26 de febrero de 2026)" },
        { href: "https://www.samsung.com/sg/support/mobile-devices/enable-fast-charging-and-fast-wireless-charging-samsung-galaxy/", label: "Samsung: carga súper rápida, PPS y cables (23 de septiembre de 2026)" },
        { href: "https://www.androidauthority.com/galaxy-a37-a57-launch-3651598/", label: "Android Authority: carga de los Galaxy A37 y A57" },
        { href: "https://www.gsmarena.com/samsung_galaxy_a17_5g-review-2869p3.php", label: "GSMArena: prueba de carga del Galaxy A17 5G" },
        { href: "https://www.mi.com/global/product/redmi-note-15-pro-5g/", label: "Xiaomi: Redmi Note 15 Pro 5G" },
        { href: "https://www.motorola.com.ar/familia-motorola-g", label: "Motorola Argentina: fichas de la familia moto g y edge" },
        { href: "https://www.usb.org/sites/default/files/2021-09/USB-IF_Cable%20Power%20Rating%20USB4%20Logo%20Announcement_FINAL.pdf", label: "USB-IF: logos de potencia de los cables USB-C" },
        { href: "https://www.tomshardware.com/peripherals/usb/the-usb-power-delivery-pd-specification-everything-you-need-to-know-about-usb-pd", label: "Tom's Hardware: cómo funcionan PD y PPS" },
        { href: "https://www.anker.com/uk/blogs/chargers/is-45w-charger-safe-for-iphone", label: "Anker: usar un cargador de más vatios (11 de septiembre de 2026)" },
      ]}
      related={[
        { href: "/tienda/categoria/cargador", label: "Cargadores en la tienda" },
        { href: INFO_GUIDES.powerBank.path, label: "Power bank: cargas y avión" },
        { href: INFO_GUIDES.cargaInalambrica.path, label: "Carga inalámbrica Qi2 y MagSafe" },
        { href: "/guias/pin-de-carga-suelto-solucion", label: "Pin de carga dañado" },
        { href: INFO_GUIDES.bateria.path, label: "Baterías reemplazables 2027" },
      ]}
    >
      <GuideSection id="buscador" title="¿De cuántos vatios tiene que ser el cargador?">
        <p>Cada fabricante publica la potencia máxima de carga por cable. Un cargador con menos vatios carga igual, más despacio. Elegí tu modelo y mirá qué tiene que decir la etiqueta.</p>
        <ChargerPicker />
        <DataBand label="Datos de cada fabricante · Leídos el 1 de diciembre de 2026" title="Qué cargador pide cada modelo">
          <BandTable
            caption="Vatios de carga por cable y contenido de la caja, por modelo"
            columns={["Modelo", "Cargador de", "Qué buscar", "En la caja"]}
            rows={CHARGER_ROWS.map((row) => [row.model, `${row.watts} W`, row.label, <span key="box" className="inline-block first-letter:uppercase">{row.box}</span>])}
          />
          <p className="text-sm">Si tu modelo no está, el dato figura en la ficha técnica del fabricante como «carga por cable» o «wired charging». No listamos modelos sin un número publicado.</p>
        </DataBand>
      </GuideSection>

      <GuideSection id="etiqueta" title="¿Qué tiene que decir la etiqueta del cargador?">
        <p>Tres cosas, en letra chica al dorso: los vatios (W), «PD» y, si tenés un Samsung, «PPS».</p>
        <p>PD es USB Power Delivery, el estándar con el que el cargador y el celular acuerdan la potencia. PPS es una función de PD que ajusta la tensión en pasos de 20 milivoltios mientras carga. Samsung la exige: avisa que la carga súper rápida puede no activarse si el cargador no tiene PPS.</p>
        <p>Para los iPhone, Apple solo indica vatios. A un iPhone 17 le alcanza un cargador USB-C de 40 W o más, y Apple informa 50 % en unos 20 minutos. Al iPhone Air y al 17e les alcanza uno de 20 W.</p>
        <p>Los Motorola que se venden en Argentina vienen con su cargador. Si lo perdés, comprá uno de los mismos vatios que figura en la ficha de tu modelo.</p>
        <ShopNote title="Cargadores y cables en la tienda de Team Celular">
          <p>Antes de comprar, compará los vatios y el protocolo de la ficha con los de tu celular. Si el cargador tiene varios puertos, fijate cómo reparte la potencia cuando usás dos a la vez. Mirá los <Link href="/tienda/categoria/cargador" prefetch={false}>cargadores</Link> y los <Link href="/tienda/categoria/cable" prefetch={false}>cables</Link> disponibles.</p>
        </ShopNote>
      </GuideSection>

      <GuideSection id="cable" title="¿Cualquier cable USB-C sirve?">
        <p>Para cargar, casi. Los cables USB-C certificados llevan un logo con su potencia: 60 W o 240 W. Para un iPhone alcanza el de 60 W.</p>
        <p>Samsung midió sus 45 W con un cable de 5 amperes. Desde el Galaxy S25, la marca aclara que el cable de 3 amperes que viene en la caja alcanza. Para los 60 W del S26 Ultra sus propias páginas no coinciden, así que usá el cable original.</p>
        <p>Si el celular carga bien con otro cable, el problema era el cable: cambialo antes de sospechar del celular.</p>
      </GuideSection>

      <GuideSection id="carga-lento" title="¿Y si carga lento con el cargador correcto?">
        <p>Probá otro cable y otro enchufe. Si sigue igual, mirá el pin de carga con una linterna. Cuando el cable entra flojo o no hace tope, muchas veces hay pelusa compactada al fondo.</p>
        <p>No la saques con una aguja ni con un clip: los contactos se doblan. En Team Celular la limpieza con microscopio cuesta de {formatArsPrice(CHARGING_PORT_CLEANING_PRICE.from)} a {formatArsPrice(CHARGING_PORT_CLEANING_PRICE.to)}. Si el pin está gastado, el <Link href="/reparaciones/cambio-pin-carga-caba">cambio de pin de carga</Link> va de {formatArsPrice(CHARGING_PORT_PRICE.from)} a {formatArsPrice(CHARGING_PORT_PRICE.to)} según el modelo.</p>
        <p>La <Link href="/guias/pin-de-carga-suelto-solucion">guía del pin de carga</Link> explica cómo distinguir un conector sucio de uno dañado. Si el celular carga rápido pero se descarga en pocas horas, el problema es otro: leé <Link href={INFO_GUIDES.bateria.path}>la guía de baterías para 2027</Link>.</p>
      </GuideSection>
    </InfoGuidePage>
  );
}
