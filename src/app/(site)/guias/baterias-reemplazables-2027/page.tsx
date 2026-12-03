import Link from "next/link";
import InfoGuidePage, { DataBand, GuideSection, ShopNote } from "@/components/seo/InfoGuidePage";
import BatteryCycleEstimator from "@/components/guides/BatteryCycleEstimator";
import { BATTERY_WARRANTY_MESSAGE } from "@/lib/copyStandards";
import { INFO_GUIDES, infoGuide, infoGuideMetadata } from "@/lib/infoGuides";
import { BATTERY_PRICE_FLOOR, formatArsPrice } from "@/lib/repairPrices";
import { SAME_DAY_FAQ } from "@/lib/workshopStats";

const guide = infoGuide("bateria");
const BATTERY_FROM = formatArsPrice(BATTERY_PRICE_FLOOR);

export const metadata = infoGuideMetadata(guide);

const faq = [
  { question: "¿Vuelven los celulares con batería extraíble en 2027?", answer: "No por obligación. Desde el 18 de febrero de 2027 Europa pide baterías que el usuario pueda cambiar, pero un celular puede seguir sellado si su batería conserva 83 % de capacidad a los 500 ciclos y 80 % a los 1.000, y si el equipo tiene protección IP67. En ese caso la cambia un profesional." },
  { question: "¿La norma europea de baterías se aplica en Argentina?", answer: "No. El reglamento rige para los equipos que se venden en la Unión Europea. En Argentina hay un proyecto de ley de derecho a reparar presentado en julio de 2026, que no está aprobado." },
  { question: "¿Cuántos ciclos dura la batería de un celular?", answer: "Depende del modelo. Apple diseña los iPhone 14 y anteriores para conservar 80 % de capacidad a los 500 ciclos, y los iPhone 15 en adelante a los 1.000, en condiciones ideales. La norma europea exige un mínimo de 800 ciclos a los celulares que se venden allá desde el 20 de junio de 2025." },
  { question: "¿Sirve cargar el celular solo hasta el 80 %?", answer: "Apple y Samsung incluyen esa opción para alargar la vida de la batería. En iPhone 15 y posteriores el tope se elige entre 80 % y 100 %, de a 5 %. En Samsung con One UI 7, la protección máxima permite 80, 85, 90 o 95 %." },
  { question: "¿Cuánto sale cambiar la batería en Team Celular?", answer: `El cambio de batería arranca en ${BATTERY_FROM} y el precio final depende del modelo. ${BATTERY_WARRANTY_MESSAGE}` },
];

export default function ReplaceableBatteriesGuide() {
  return (
    <InfoGuidePage
      guide={guide}
      eyebrow="Batería · Norma europea y lo que pasa acá"
      lead={<>
        <p>Desde el 18 de febrero de 2027, Europa exige que el usuario pueda sacar y cambiar la batería de los aparatos portátiles. Los celulares tienen una salida: si la batería aguanta 1.000 ciclos y el equipo resiste el agua, puede seguir sellado y cambiarse en un taller.</p>
        <p>En Argentina esa norma no rige. Acá la batería se sigue cambiando en un servicio técnico, y en Team Celular el cambio arranca en {BATTERY_FROM}.</p>
      </>}
      keyPoints={[
        "No esperes la vuelta de la tapa trasera: la mayoría de los iPhone y Galaxy de gama alta ya cumple la excepción.",
        "Con una carga completa por día, 500 ciclos se cumplen en un año y cuatro meses. Los 1.000, en dos años y nueve meses.",
        "El calor acorta la vida de la batería. Apple pide no pasar los 35 °C.",
      ]}
      toc={[
        { href: "#que-exige", label: "Qué exige Europa" },
        { href: "#excepcion", label: "La excepción" },
        { href: "#argentina", label: "Qué pasa en Argentina" },
        { href: "#ciclos", label: "Calculá tus ciclos" },
        { href: "#cuidado", label: "Cómo cuidarla" },
      ]}
      faq={faq}
      sources={[
        { href: "https://www.ul.com/news/eu-expands-portable-battery-removability-derogations", label: "UL Solutions: fecha de aplicación del artículo 11 y nuevas excepciones (octubre de 2026)" },
        { href: "https://eur-lex.europa.eu/eli/C/2025/214/oj/eng", label: "Comisión Europea: guía C/2025/214 sobre baterías extraíbles" },
        { href: "https://energy-efficient-products.ec.europa.eu/product-list/smartphones-and-tablets_en", label: "Comisión Europea: requisitos de ecodiseño para celulares y tablets" },
        { href: "https://annielab.org/2026/06/08/analysis-overlapping-eu-regulations-fueled-confusion-over-smartphone-batteries/", label: "AnnieLab: análisis de la superposición de normas (8 de junio de 2026)" },
        { href: "https://www.ifixit.com/News/111220/ecodesign-for-smartphones-now-in-effect", label: "iFixit: qué deja afuera el ecodiseño (20 de junio de 2025)" },
        { href: "https://support.apple.com/en-us/101575", label: "Apple: ciclos de diseño de la batería del iPhone" },
        { href: "https://www.apple.com/batteries/maximizing-performance/", label: "Apple: temperatura y cuidado de la batería" },
        { href: "https://www.samsung.com/uk/support/galaxy-battery/battery-protection-tips/", label: "Samsung: modos de protección de batería" },
        { href: "https://www.parlamentario.com/2026/07/18/pagano-impulsa-una-ley-para-garantizar-el-derecho-a-reparar-y-prohibir-la-obsolescencia-programada/", label: "Parlamentario: proyecto de derecho a reparar (18 de julio de 2026)" },
      ]}
      related={[
        { href: "/reparaciones/cambio-bateria-caba", label: "Cambio de batería en CABA" },
        { href: "/guias/cambio-bateria-celular", label: "Guía de cambio de batería" },
        { href: INFO_GUIDES.actualizaciones.path, label: "Hasta cuándo se actualiza tu celular" },
        { href: INFO_GUIDES.cargador.path, label: "Qué cargador comprar" },
      ]}
    >
      <GuideSection id="que-exige" title="¿Qué exige Europa desde el 18 de febrero de 2027?">
        <p>Ese día empieza a aplicarse el artículo 11 del Reglamento (UE) 2023/1542. Pide que las baterías de los aparatos portátiles se puedan sacar y reemplazar por el usuario. Muchos titulares lo resumieron como «vuelven los celulares con tapa», y el texto dice otra cosa.</p>
        <p>Para celulares y tablets manda una norma distinta: el reglamento de ecodiseño 2023/1670, que rige desde el 20 de junio de 2025. La Comisión Europea lo aclaró en su guía C/2025/214. Cuando las dos normas se pisan, vale la de ecodiseño.</p>
        <DataBand label="Unión Europea · Desde el 20 de junio de 2025" title="Lo mínimo que el ecodiseño le pide a un celular">
          <dl className="divide-y divide-[#d2d2d7] border-y border-[#d2d2d7]">
            {[
              ["Batería", "80 % de capacidad después de 800 ciclos"],
              ["Repuestos", "Disponibles 7 años después de que el modelo deja de venderse, con entrega en 5 a 10 días hábiles"],
              ["Sistema operativo", "Actualizaciones durante 5 años desde la última unidad vendida"],
              ["Etiqueta", "Clase energética, autonomía, ciclos, resistencia a caídas, reparabilidad de la A a la E y protección contra agua"],
            ].map(([term, detail]) => (
              <div key={term} className="grid gap-1 py-3 sm:grid-cols-[10rem_1fr]">
                <dt className="font-semibold">{term}</dt>
                <dd>{detail}</dd>
              </div>
            ))}
          </dl>
          <p className="text-sm">Son pisos para los equipos que se venden en la Unión Europea. Un fabricante puede prometer más.</p>
        </DataBand>
      </GuideSection>

      <GuideSection id="excepcion" title="¿Qué celulares pueden seguir con la batería sellada?">
        <p>El ecodiseño deja dos caminos. En el primero, el usuario cambia la batería con herramientas comunes. En el segundo la cambia un profesional, y a cambio el fabricante tiene que cumplir tres condiciones a la vez:</p>
        <ol className="list-decimal space-y-1 pl-6">
          <li>83 % de capacidad después de 500 ciclos.</li>
          <li>80 % de capacidad después de 1.000 ciclos.</li>
          <li>Protección IP67 contra polvo y agua.</li>
        </ol>
        <p>AnnieLab revisó en junio de 2026 el registro europeo de productos (EPREL) y encontró que la mayoría de los iPhone y Galaxy de gama alta ya declara esas cifras. No encontramos anuncios de Apple, Samsung, Xiaomi ni Motorola sobre un rediseño con tapa para 2027.</p>
        <p>iFixit, que desarma y puntúa equipos, marcó los huecos el día que la norma entró en vigencia. La pantalla dejó de contar como pieza que cambia el usuario. La etiqueta no mira cuánto cuestan los repuestos. Y el fabricante todavía puede hacer que el equipo limite una pieza que no registró él.</p>
      </GuideSection>

      <GuideSection id="argentina" title="¿Cambia algo en Argentina?">
        <p>Por ley, nada. El reglamento europeo no se aplica acá y no encontramos anuncios de cambios para los equipos que se venden en el país.</p>
        <p>En el Congreso hay un proyecto de derecho a reparar que la diputada Marcela Pagano presentó en julio de 2026. Prohíbe la obsolescencia programada y pide repuestos garantizados y un índice de reparabilidad. No está aprobado.</p>
        <p>En un celular sellado la batería va pegada al chasis. Cambiarla pide abrir el equipo con calor, despegarla sin doblarla y volver a cerrar. Por eso sigue siendo trabajo de taller.</p>
        <ShopNote title={`Cambio de batería desde ${BATTERY_FROM}`}>
          <p>¿Sale en el día? {SAME_DAY_FAQ.answer}</p>
          <p>{BATTERY_WARRANTY_MESSAGE} Los precios por modelo están en <Link href="/reparaciones/cambio-bateria-caba">cambio de batería en CABA</Link>.</p>
        </ShopNote>
      </GuideSection>

      <GuideSection id="bateria-hinchada" title="¿Qué hago si la batería parece hinchada?">
        <p>Si la tapa o la pantalla se levantan, o el equipo se calienta de forma anormal, puede haber un problema de batería. Dejá de usar el equipo. No lo cargues, presiones ni abras. Consultanos antes de trasladarlo. Si hay humo o fuego, alejate y llamá a emergencias desde un lugar seguro.</p>
      </GuideSection>

      <GuideSection id="ciclos" title="¿Cuántos ciclos lleva tu batería?">
        <p>Un ciclo es gastar el 100 % de la capacidad, aunque sea en partes. Si hoy usás 60 % y mañana 40 %, sumaste un ciclo. Apple diseña los iPhone 14 y anteriores para conservar 80 % de capacidad a los 500 ciclos. En los iPhone 15 y posteriores, a los 1.000.</p>
        <BatteryCycleEstimator />
        <p>El conteo real aparece en Ajustes &gt; Batería en los iPhone 15 y posteriores. Los Pixel 8a y posteriores también lo muestran, y marcan el estado como «Reducida» cuando la capacidad baja de 80 %. Si tu modelo no lo informa, en el taller revisamos consumo, carga y los datos de salud que el equipo tenga antes de cotizar.</p>
      </GuideSection>

      <GuideSection id="cuidado" title="¿Qué gasta la batería antes de tiempo?">
        <p>El calor. Apple da como rango ideal de 16 a 22 °C y pide evitar más de 35 °C. Un celular al sol sobre el tablero del auto en enero los supera. Evitá cargarlo si está caliente por el ambiente y esperá a que vuelva a temperatura normal. Si el calor es anormal, seguí la indicación de seguridad de arriba.</p>
        <p>Lo segundo es dejarlo horas al 100 %. Si lo enchufás toda la noche, poné un tope de carga. En iPhone 15 y posteriores se elige entre 80 % y 100 %, de a 5 %. En Samsung con One UI 7, la protección «Máxima» corta en 80, 85, 90 o 95 %, y la «Básica» frena en 100 % y retoma cuando baja a 95 %.</p>
        <p>Nuestra recomendación es 80 % u 85 % para todos los días y 100 % la mañana que sabés que vas a estar afuera. Perdés un rato de pantalla y la batería llega más lejos.</p>
      </GuideSection>

      <GuideSection id="cuando-cambiarla" title="¿Cuándo conviene cambiarla?">
        <p>Cuando no llegás a la noche con tu uso de siempre y el resto del equipo anda bien.</p>
        <p>Antes de pagar el cambio, fijate <Link href={INFO_GUIDES.actualizaciones.path}>hasta cuándo recibe actualizaciones tu modelo</Link>. Una batería nueva no le agrega años de software. Si además tiene la pantalla rota o falla la carga, compará el total con <Link href="/guias/reparar-celular-o-comprar-otro">la guía para decidir entre reparar y comprar otro</Link>.</p>
      </GuideSection>
    </InfoGuidePage>
  );
}
