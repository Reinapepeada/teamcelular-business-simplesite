import Link from "next/link";
import InfoGuidePage, { DataBand, GuideSection, ShopNote } from "@/components/seo/InfoGuidePage";
import UpdateFinder from "@/components/guides/UpdateFinder";
import { BUDGET_RESPONSE_MESSAGE } from "@/lib/copyStandards";
import { INFO_GUIDES, infoGuide, infoGuideMetadata } from "@/lib/infoGuides";
import { BATTERY_PRICE_FLOOR, BRAND_REPAIR_PRICES, CHARGING_PORT_PRICE, formatArsPrice } from "@/lib/repairPrices";

const guide = infoGuide("actualizaciones");
const GALAXY_S_SCREEN = BRAND_REPAIR_PRICES.samsung[1];

export const metadata = infoGuideMetadata(guide);

const faq = [
  { question: "¿Hasta cuándo se actualiza el iPhone 11?", answer: "El iPhone 11 recibe iOS 27, que salió el 14 de septiembre de 2026. Apple no publica fechas de fin de soporte, así que no hay un mes confirmado. Las funciones de Apple Intelligence piden un iPhone 15 Pro o posterior." },
  { question: "¿Cuántos años de actualizaciones da Samsung?", answer: "Siete años en los Galaxy S desde el S24. En los Galaxy A37 y A57, seis versiones de Android y seis años de parches de seguridad. Los modelos anteriores tienen menos: el Galaxy S22 deja de recibir parches en febrero de 2027." },
  { question: "¿Qué Samsung se quedan sin actualizaciones en 2027?", answer: "El Galaxy S21 FE en enero, la línea S22 en febrero, el A53 5G en abril, el A14 en mayo y los Z Fold4 y Z Flip4 en agosto. Son las fechas que publicó Engadget en julio de 2026 a partir de la política de Samsung." },
  { question: "¿Un celular sin actualizaciones deja de funcionar?", answer: "No. Sigue prendiendo y abre las apps que ya tenía. Deja de recibir parches de seguridad, y con el tiempo algunas apps suben la versión de sistema que piden y dejan de instalarse." },
  { question: "¿Cambiar la batería o la pantalla le agrega actualizaciones?", answer: "No. Una pieza nueva no cambia el calendario del fabricante. Por eso conviene mirar cuánto soporte le queda al equipo antes de pagar un arreglo caro." },
];

const POLICIES = [
  ["Apple", "No publica fechas. iOS 27 funciona en el iPhone 11 y posteriores, y en los SE de 2020 y 2022. Es la misma lista que tenía iOS 26."],
  ["Samsung", "Siete años en los Galaxy S desde el S24. Seis versiones de Android y seis años de parches en los Galaxy A37 y A57."],
  ["Google", "Siete años desde el Pixel 8."],
  ["Xiaomi", "Cuatro versiones de Android y seis años de parches en los Redmi Note 14 y Note 15, según informó GSMArena."],
  ["Motorola", "Dos versiones de Android y tres años de parches en los moto g 2026 y edge 2026, según Android Authority. Los razr 2026 tienen tres versiones y cuatro años."],
];

export default function UpdateSupportGuide() {
  return (
    <InfoGuidePage
      guide={guide}
      eyebrow="Software · Antes de arreglar o de comprar un usado"
      lead={<>
        <p>Un celular sin actualizaciones sigue andando, pero deja de recibir parches de seguridad. En 2027 les toca a los Galaxy S22, A53 5G y A14, y a los Pixel 6a y 7.</p>
        <p>El iPhone 11 sigue adentro: recibe iOS 27, igual que todos los modelos posteriores.</p>
      </>}
      keyPoints={[
        "Samsung da siete años a los Galaxy S desde el S24, y seis a los A37 y A57.",
        "Apple no publica fecha de fin. iOS 27 mantiene la misma lista de equipos que iOS 26.",
        "Mirá cuánto soporte le queda al equipo antes de pagar un arreglo caro o de señar un usado.",
      ]}
      toc={[
        { href: "#buscador", label: "Buscá tu modelo" },
        { href: "#marcas", label: "Qué promete cada marca" },
        { href: "#que-pasa", label: "Qué pasa cuando termina" },
        { href: "#arreglar", label: "¿Conviene arreglarlo?" },
        { href: "#como-ver", label: "Cómo ver tu parche" },
      ]}
      faq={faq}
      sources={[
        { href: "https://support.apple.com/guide/iphone/iphone-models-compatible-with-ios-27-iphe3fa5df43/ios", label: "Apple: modelos de iPhone compatibles con iOS 27" },
        { href: "https://www.macrumors.com/2026/09/14/ios-27-compatible-iphones/", label: "MacRumors: equipos compatibles con iOS 27 (14 de septiembre de 2026)" },
        { href: "https://news.samsung.com/us/samsung-unveils-galaxy-a57-5g-and-galaxy-a37-5g-packing-pro-level-features-at-awesome-price/", label: "Samsung Newsroom: política de los Galaxy A57 y A37" },
        { href: "https://www.androidauthority.com/samsung-galaxy-s21-series-end-of-updates-3637553/", label: "Android Authority: fin de los parches del Galaxy S21 (3 de febrero de 2026)" },
        { href: "https://www.engadget.com/2206707/these-popular-smartphones-are-in-their-last-year-of-software-support/", label: "Engadget: celulares en su último año de soporte (5 de julio de 2026)" },
        { href: "https://www.gsmarena.com/redmi_note_14_gets_six_years_of_security_updates_four_major_android_updates-news-66574.php", label: "GSMArena: política del Redmi Note 14" },
        { href: "https://www.androidauthority.com/motorola-edge-2026-software-update-policy-3701026/", label: "Android Authority: política del Motorola edge 2026" },
        { href: "https://www.marval.com/Publicacion/enacom-refuerza-el-control-de-imei-irregulares-17609", label: "Marval: resoluciones de ENACOM sobre IMEI de 2026" },
      ]}
      related={[
        { href: "/guias/reparar-celular-o-comprar-otro", label: "Reparar o comprar otro celular" },
        { href: INFO_GUIDES.bateria.path, label: "Baterías reemplazables 2027" },
        { href: "/reparaciones/cambio-pantalla-caba", label: "Cambio de pantalla en CABA" },
        { href: "/reparaciones/eliminar-virus-celular-caba", label: "Quitar virus y publicidad" },
      ]}
    >
      <GuideSection id="buscador" title="¿Hasta cuándo recibe parches tu modelo?">
        <p>La tabla reúne los modelos que tienen una fecha publicada o una promesa de años del fabricante. Si tu equipo no figura, más abajo explicamos cómo ver el último parche que recibió.</p>
        <DataBand label="Parches de seguridad · Al 1 de diciembre de 2026" title="Buscá tu celular">
          <UpdateFinder />
          <p className="text-sm">Las fechas con mes salen de la lista de Engadget de julio de 2026. Las que tienen solo el año son el lanzamiento más los años que promete cada marca.</p>
        </DataBand>
      </GuideSection>

      <GuideSection id="marcas" title="¿Cuántos años promete cada marca?">
        <p>La promesa depende de la gama y del año en que salió el equipo. El Galaxy S22 pierde los parches en 2027. El S24 salió dos años después y los tiene hasta 2031.</p>
        <dl className="divide-y divide-[#333336] border-y border-[#333336]">
          {POLICIES.map(([brand, policy]) => (
            <div key={brand} className="grid gap-1 py-4 sm:grid-cols-[8rem_1fr]">
              <dt className="font-semibold text-[#f5f5f7]">{brand}</dt>
              <dd>{policy}</dd>
            </div>
          ))}
        </dl>
        <p>En Europa hay un piso legal desde el 20 de junio de 2025: cinco años de actualizaciones contados desde la última unidad vendida. Esa norma no rige en Argentina. La explicamos en <Link href={INFO_GUIDES.bateria.path}>la guía de baterías para 2027</Link>.</p>
      </GuideSection>

      <GuideSection id="que-pasa" title="¿Qué pasa cuando se terminan las actualizaciones?">
        <p>El celular no se apaga ni se bloquea. Deja de recibir parches, y una falla de seguridad que aparezca después queda abierta en ese equipo.</p>
        <p>Las apps siguen andando hasta que cada una sube la versión de sistema que pide. Cuándo pasa depende de la app, no del fabricante del celular.</p>
        <p>El corte tampoco es de un día para el otro. Los Galaxy S21 salieron del calendario de parches de Samsung en febrero de 2026. Ese mismo mes, los S22 y el S21 FE pasaron a recibirlos cada tres meses.</p>
      </GuideSection>

      <GuideSection id="arreglar" title="¿Conviene arreglar un celular que se queda sin soporte?">
        <p>Depende de cuánto cueste el arreglo. Un cambio de batería arranca en {formatArsPrice(BATTERY_PRICE_FLOOR)} y uno de pin de carga en {formatArsPrice(CHARGING_PORT_PRICE.from)}. Son gastos chicos frente a un equipo nuevo, y pueden cerrar aunque queden pocos meses de parches.</p>
        <p>Una pantalla de gama alta es otra cuenta. En un Galaxy S o Ultra, el cambio va de {formatArsPrice(GALAXY_S_SCREEN.from)} a {formatArsPrice(GALAXY_S_SCREEN.to)}. Si es un S22, que pierde los parches en febrero de 2027, compará ese presupuesto con un reemplazo antes de aprobarlo.</p>
        <ShopNote title="Primero te decimos qué tiene y cuánto sale">
          <p>{BUDGET_RESPONSE_MESSAGE} Con ese presupuesto y la fecha de la tabla podés hacer la cuenta completa. La guía para <Link href="/guias/reparar-celular-o-comprar-otro">decidir entre reparar y comprar otro</Link> repasa qué más comparar.</p>
        </ShopNote>
        <p>Si vas a comprar un usado, buscalo en la tabla antes de señar. Y cargá el IMEI en <a href="https://www.enacom.gob.ar/imei" rel="noopener noreferrer">enacom.gob.ar/imei</a>: la base incluye equipos denunciados en otros países.</p>
      </GuideSection>

      <GuideSection id="como-ver" title="¿Cómo ver qué versión y qué parche tenés?">
        <p>En Android, entrá a Ajustes &gt; Acerca del teléfono &gt; Información de software. Ahí figura la versión de Android y el «nivel de parche de seguridad», con su fecha. Si esa fecha tiene más de un año y Ajustes &gt; Actualización de software no ofrece nada, lo más probable es que el equipo ya no reciba parches.</p>
        <p>En iPhone, entrá a Ajustes &gt; General &gt; Actualización de software. Si ofrece iOS 27, el equipo sigue con soporte.</p>
        <p>Un celular que muestra publicidad sola o apps que no instalaste tiene otro problema. Para eso está <Link href="/guias/celular-con-virus-que-hacer">la guía de celular con virus</Link>.</p>
      </GuideSection>
    </InfoGuidePage>
  );
}
