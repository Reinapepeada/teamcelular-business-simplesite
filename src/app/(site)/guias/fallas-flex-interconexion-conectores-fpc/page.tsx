import Image from "next/image";
import Link from "next/link";
import { BsCpu, BsLightningCharge, BsSearch, BsTools, BsCheckCircle, BsPlayCircle, BsPhone, BsArrowDown, BsArrowRight, BsCashCoin } from "react-icons/bs";
import ArticleSchema from "@/components/seo/ArticleSchema";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import GuideByline from "@/components/seo/GuideByline";
import VideoSchema from "@/components/seo/VideoSchema";
import TrackedCtaLink from "@/components/cro/TrackedCtaLink";
import { FPC_GUIDE } from "@/lib/fpcGuide";
import { buildWebsiteMetadata, getSiteUrl } from "@/lib/seoMetadata";

const SITE_URL = getSiteUrl();
const PAGE_URL = `${SITE_URL}${FPC_GUIDE.path}`;
const MODIFIED_TIME = "2026-12-22T00:00:00-03:00";

export const metadata = buildWebsiteMetadata({
  path: FPC_GUIDE.path,
  title: "Fallas del flex y conectores FPC de celulares | Team Celular",
  description: FPC_GUIDE.description,
  ogType: "article",
  openGraphImagePath: FPC_GUIDE.image,
  openGraphImageDimensions: { width: 1440, height: 1080 },
  openGraphImageAlt: "Conector en la placa de un celular bajo microscopio, foto de Team Celular",
});

export default function FpcGuidePage() {
  return (
    <article className="mx-auto w-full max-w-[808px] space-y-9 bg-tc-canvas px-4 py-8 text-tc-silk sm:px-6 sm:py-12">
      <ArticleSchema title={FPC_GUIDE.title} description={FPC_GUIDE.description} publishedTime={FPC_GUIDE.publishedTime} modifiedTime={MODIFIED_TIME} image={`${SITE_URL}${FPC_GUIDE.image}`} url={PAGE_URL} about={["Flex de interconexión", "Conectores FPC", "Diagnóstico de celulares"]} />
      <VideoSchema name="Limpieza del conector de un flex bajo microscopio" description="Un cepillo trabaja sobre el conector del extremo de un flex. Fragmento sin audio de una etapa del proceso; no documenta el diagnóstico completo ni la prueba final del equipo." contentPath={FPC_GUIDE.video} thumbnailPath={FPC_GUIDE.poster} uploadDate={FPC_GUIDE.publishedTime} duration="PT25S" />
      <VideoSchema name="Resoldadura de un conector FPC bajo microscopio" description="Trabajo de resoldadura sobre las uniones de un conector montado en placa. Fragmento del proceso de laboratorio, sin audio; las pruebas funcionales se realizan por separado." contentPath="/videos/guias/fpc/resoldadura-conector-fpc.mp4" thumbnailPath="/images/guias/fpc/resoldadura-conector-poster.jpg" uploadDate={FPC_GUIDE.publishedTime} duration="PT50S" />
      <VideoSchema name="Comprobación de la pantalla del equipo en el taller" description="El teléfono se muestra encendido y se interactúa con la pantalla. Fragmento sin audio de la comprobación; no muestra todas las pruebas de carga, señal ni estabilidad." contentPath="/videos/guias/fpc/comprobacion-equipo.mp4" thumbnailPath="/images/guias/fpc/comprobacion-equipo-poster.jpg" uploadDate={FPC_GUIDE.publishedTime} duration="PT12.983S" />
      <BreadcrumbJsonLd items={[{ name: "Inicio", url: `${SITE_URL}/` }, { name: "Guías", url: `${SITE_URL}/guias` }, { name: "Flex y conectores FPC", url: PAGE_URL }]} />
      <nav aria-label="Ruta de navegación" className="flex flex-wrap items-center gap-2 text-sm text-tc-ash">
        <Link href="/guias" className="tc-link inline-flex min-h-11 items-center">Guías</Link>
        <span aria-hidden>/</span><span aria-current="page">Flex y conectores FPC</span>
      </nav>
      <header className="space-y-5">
        <p className="tc-eyebrow">Conexiones internas · Fotos del laboratorio</p>
        <h1 className="text-balance text-[clamp(1.75rem,4.5vw,3rem)] font-semibold leading-[1.12] tracking-[-0.025em]">{FPC_GUIDE.title}</h1>
        <p className="text-[17px] leading-7 text-tc-ash">El FPC de un celular es un circuito impreso flexible: una lámina fina con pistas que une partes del teléfono. En el taller le decimos flex. Hay flex de carga, de pantalla y de botones; el que une las dos placas se suele llamar flex main.</p>
        <GuideByline modifiedTime={MODIFIED_TIME} />
      </header>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
        <p>¿Tu celular ya tiene un problema?</p>
        <TrackedCtaLink href="https://wa.me/5491151034595?text=Hola%20Team%20Celular%2C%20le%C3%AD%20la%20gu%C3%ADa%20de%20flex%20y%20conectores%20FPC%20y%20tengo%20una%20consulta.%20Marca%20y%20modelo%3A" ctaName="fpc_guide_top_whatsapp" ctaLocation="fpc_guide_top" ctaVariant="whatsapp" external className="tc-btn tc-btn-primary">Consultar por WhatsApp</TrackedCtaLink>
      </div>
      <nav aria-label="En este artículo" className="rounded-[28px] bg-tc-charcoal p-5 sm:p-6">
        <p className="mb-3 text-sm text-tc-ash">Elegí por dónde empezar</p>
        <div className="flex flex-wrap gap-x-6 gap-y-1">
          <a href="#casos-y-precios" className="tc-link inline-flex min-h-11 items-center gap-2"><BsCashCoin aria-hidden />Casos y precios</a>
          <a href="#conexion" className="tc-link inline-flex min-h-11 items-center gap-2"><BsCpu aria-hidden />Cómo se conectan</a>
          <a href="#sintomas" className="tc-link inline-flex min-h-11 items-center gap-2"><BsLightningCharge aria-hidden />Qué puede fallar</a>
          <a href="#resoldadura" className="tc-link inline-flex min-h-11 items-center gap-2"><BsPlayCircle aria-hidden />Ver la resoldadura</a>
        </div>
      </nav>
        <p className="leading-7 text-tc-ash">En los equipos que tienen una placa de carga separada de la placa principal, un flex une ambos conjuntos. El flexible, sus conectores y las uniones con la placa son puntos distintos que hay que revisar antes de decidir qué reparar.</p>
        <p className="leading-7 text-tc-ash">En Team Celular, en CABA, usamos el microscopio para observar estas piezas. Las fotos y los videos de este artículo muestran el flex dentro del equipo y el trabajo sobre sus conectores. Incluimos tres reparaciones de Samsung Galaxy A34, A54 y A70 con sus importes, para explicar por qué identificar la falla cambia el trabajo que corresponde hacer.</p>
        <figure className="space-y-3">
          <Image src="/images/guias/fpc/conector-en-placa.webp" alt="Conector montado sobre la placa de un celular, junto a los blindajes metálicos, visto bajo microscopio." width={1440} height={1080} sizes="(max-width: 767px) calc(100vw - 32px), 760px" priority className="h-auto w-full rounded-xl" />
          <figcaption className="text-sm leading-6 text-tc-ash">Conector montado en placa. Sus contactos forman una parte de la conexión; la otra está en el extremo del flex. Foto del laboratorio de Team Celular.</figcaption>
        </figure>
      <section id="casos-y-precios" className="scroll-mt-24 space-y-5 rounded-[28px] bg-tc-silk p-5 text-tc-charcoal sm:p-7">
        <p className="text-xs uppercase tracking-[0.12em]">Casos del taller · Pesos argentinos</p>
        <h2 className="flex items-start gap-3 text-2xl font-semibold leading-tight"><BsCheckCircle aria-hidden className="mt-1 shrink-0" />Tres reparaciones, tres presupuestos</h2>
        <p className="leading-7">El material de esta guía corresponde a tres casos resueltos en el taller: Samsung Galaxy A34, A54 y A70. En el A34, la consulta fue por una falla de pantalla. También atendimos una falla de carga y, en otro trabajo reciente, un equipo que se apagaba de repente. Son ejemplos de por qué no alcanza con preguntar si el celular carga.</p>
        <dl className="grid gap-4 border-y border-tc-line py-5 sm:grid-cols-3">
          <div><dt className="flex items-center gap-2 text-sm"><BsPhone aria-hidden />Galaxy A34</dt><dd className="mt-2 text-3xl font-semibold">$139.000</dd></div>
          <div><dt className="flex items-center gap-2 text-sm"><BsPhone aria-hidden />Galaxy A54</dt><dd className="mt-2 text-3xl font-semibold">$169.000</dd></div>
          <div><dt className="flex items-center gap-2 text-sm"><BsPhone aria-hidden />Galaxy A70</dt><dd className="mt-2 text-3xl font-semibold">$75.000</dd></div>
        </dl>
        <p className="text-sm leading-6">Importes de estos casos, informados por el taller el 13 de noviembre de 2026. El presupuesto de otro equipo depende del diagnóstico, los conectores afectados y los repuestos necesarios; estos valores no son una tarifa única por modelo.</p>
        <p className="leading-7">Una reparación se considera resuelta cuando se recupera la función que fallaba y se comprueba el equipo. Más abajo mostramos el proceso y explicamos qué debe revisarse antes de dar el trabajo por terminado.</p>
      </section>
      <section id="conexion" className="scroll-mt-24 space-y-5">
        <h2 className="tc-heading !text-2xl flex items-start gap-3"><BsCpu aria-hidden className="mt-1 shrink-0 text-tc-link" />¿Qué es el flex de un celular y qué significa FPC?</h2>
        <p className="leading-7 text-tc-ash">FPC son las siglas de <em>Flexible Printed Circuit</em>: circuito impreso flexible. En el taller también se usa “conector FPC” para nombrar la conexión de ese flexible con la placa. Existen diferentes diseños, por eso el modelo del equipo importa al identificar el repuesto y la forma de conectarlo.</p>
        <p className="leading-7 text-tc-ash">En esta guía nos centramos en el flex de interconexión, el que une la placa principal (main board) con la placa de carga.</p>
        <p className="leading-7 text-tc-ash">Conviene distinguir tres elementos: el cuerpo del flex, el conector que lleva en su extremo y el conector montado en la placa. Un daño en cualquiera de ellos puede interrumpir la conexión, pero no se repara de la misma manera. Si el diagnóstico confirma que falla el cuerpo del flex, corresponde un <Link href="/reparaciones/cambio-flex-caba" className="tc-link underline underline-offset-4">cambio de flex</Link>.</p>
        <figure className="rounded-[28px] bg-tc-charcoal p-5 sm:p-7">
          <div className="grid items-center gap-4 text-center sm:grid-cols-[1fr_auto_1fr_auto_1fr]">
            <div><BsCpu aria-hidden className="mx-auto mb-3 text-3xl text-tc-link" /><p className="font-semibold">Placa principal</p><p className="mt-1 text-sm text-tc-ash">Conector de un extremo</p></div>
            <div aria-hidden><BsArrowDown className="mx-auto sm:hidden" /><BsArrowRight className="hidden sm:block" /></div>
            <div><span aria-hidden className="mx-auto mb-3 block h-10 w-16 border-x-8 border-y-2 border-tc-link" /><p className="font-semibold">Flex de interconexión</p><p className="mt-1 text-sm text-tc-ash">Pistas y conectores</p></div>
            <div aria-hidden><BsArrowDown className="mx-auto sm:hidden" /><BsArrowRight className="hidden sm:block" /></div>
            <div><BsLightningCharge aria-hidden className="mx-auto mb-3 text-3xl text-tc-link" /><p className="font-semibold">Placa inferior</p><p className="mt-1 text-sm text-tc-ash">Carga y otras funciones</p></div>
          </div>
          <figcaption className="mt-5 border-t border-tc-graphite pt-4 text-sm leading-6 text-tc-ash">Esquema simplificado de la conexión. La distribución y las funciones cambian según el modelo; no representa el circuito de un teléfono concreto.</figcaption>
        </figure>
        <div className="grid gap-6 sm:grid-cols-2">
          <figure className="space-y-3"><Image src="/images/guias/fpc/placa-carga-flex.webp" alt="Placa inferior de un celular abierto y dos extremos de flex, junto al conector montado en placa." width={1280} height={1280} sizes="(max-width: 639px) calc(100vw - 32px), 368px" className="h-auto w-full rounded-xl" /><figcaption className="text-sm leading-6 text-tc-ash">La placa inferior y los extremos del flex: una vista del conjunto antes del aumento del microscopio.</figcaption></figure>
          <figure className="space-y-3"><Image src="/images/guias/fpc/flex-placa-principal.webp" alt="Interior de un celular con el flex de interconexión conectado a la placa principal, junto a las cámaras." width={1280} height={1280} sizes="(max-width: 639px) calc(100vw - 32px), 368px" className="h-auto w-full rounded-xl" /><figcaption className="text-sm leading-6 text-tc-ash">El otro extremo llega a la placa principal. Por eso se revisan ambos lados de la conexión.</figcaption></figure>
        </div>
        <figure className="space-y-3">
          <Image src="/images/guias/fpc/extremo-flex.webp" alt="Extremo de un flex de celular con su conector y las pistas que llegan a él." width={1440} height={1080} sizes="(max-width: 767px) calc(100vw - 32px), 760px" className="h-auto w-full rounded-xl" />
          <figcaption className="text-sm leading-6 text-tc-ash">Extremo del flex bajo microscopio. Se distinguen las pistas del circuito flexible y el conector que permite unirlo a la placa.</figcaption>
        </figure>
      </section>
      <section id="modelos" className="scroll-mt-24 space-y-5">
        <h2 className="tc-heading !text-2xl flex items-start gap-3"><BsPhone aria-hidden className="mt-1 shrink-0 text-tc-link" />¿En qué celulares puede aparecer esta falla?</h2>
        <p className="leading-7 text-tc-ash">Puede presentarse en equipos que utilizan un flex entre la placa de carga y la placa principal. En el taller trabajamos con modelos de Samsung Galaxy A, S y M; Motorola E, G y Edge; y Xiaomi, POCO y Redmi, incluida la línea Redmi Note, que emplean este tipo de conexión.</p>
        <p className="leading-7 text-tc-ash">Esto no significa que todos los modelos de esas familias tengan la misma distribución interna ni que todos vayan a presentar el problema. Para revisar el equipo y buscar un repuesto compatible hace falta identificar el modelo exacto y, cuando corresponda, su variante.</p>
      </section>
      <section id="sintomas" className="scroll-mt-24 space-y-5">
        <h2 className="tc-heading !text-2xl flex items-start gap-3"><BsLightningCharge aria-hidden className="mt-1 shrink-0 text-tc-link" />¿Cómo saber si falla el flex o el pin de carga?</h2>
        <p className="leading-7 text-tc-ash">El síntoma por sí solo no alcanza. Que el teléfono no cargue, cargue de forma intermitente o tenga problemas al conectarse por USB no identifica automáticamente un flex dañado. Según el diseño, la placa inferior y sus conexiones pueden intervenir en la carga, el micrófono, el parlante, los auriculares o parte del recorrido de señal. En algunos equipos también hay funciones de pantalla, huella o encendido relacionadas con los flex y sus conexiones. No todas pasan por el mismo flexible: hay que revisar el circuito del modelo concreto.</p>
        <p className="leading-7 text-tc-ash">El pin o puerto de carga es donde enchufás el cable. El flex de interconexión está dentro del teléfono. Antes de atribuir la falla a una conexión interna, hay que comprobar el cable, el cargador y el puerto, y continuar la revisión según el resultado.</p>
        <p className="leading-7 text-tc-ash">También importa cómo empezó el problema: si apareció después de un golpe, de contacto con líquido o de una reparación anterior. Esos antecedentes orientan la búsqueda; no reemplazan el diagnóstico.</p>
        <p className="leading-7 text-tc-ash">Si la dificultad está en el puerto externo, podés consultar nuestra <Link href="/guias/pin-de-carga-suelto-solucion" className="tc-link underline underline-offset-4">guía sobre fallas del pin de carga</Link>.</p>
      </section>
      <section id="danos" className="scroll-mt-24 space-y-5">
        <h2 className="tc-heading !text-2xl flex items-start gap-3"><BsCpu aria-hidden className="mt-1 shrink-0 text-tc-link" />¿Qué pasa si se rompe el flex o su conector?</h2>
        <p className="leading-7 text-tc-ash">El celular puede dejar de cargar, <Link href="/guias/pantalla-con-lineas-causas-reparacion" className="tc-link underline underline-offset-4">mostrar líneas o quedarse sin imagen</Link>, o apagarse de golpe, según qué líneas se corten. El daño puede estar en las pistas del flexible, en los contactos del conector o en la unión de este con la placa. Por ejemplo, un flex puede tener una pista interrumpida aunque su conector siga encastrando. También puede ocurrir lo contrario: el flexible está en condiciones, pero el conector de la placa tiene un problema.</p>
        <p className="leading-7 text-tc-ash">La forma de conectar y desconectar estas piezas también importa. Un encastre desalineado o un esfuerzo sobre el conector puede dañar contactos o partes de su estructura. Los fabricantes incluyen precauciones específicas de manipulación para evitar esos daños; no todos los conectores se retiran de la misma manera. <a href="https://www.hirose.com/en/product/series/DF37" className="tc-link underline underline-offset-4">Catálogo y precauciones de Hirose (serie DF37)</a>.</p>
        <p className="leading-7 text-tc-ash">Por eso, que una pieza entre en su lugar no demuestra que la conexión eléctrica funcione correctamente.</p>
        <figure className="space-y-3">
          <Image src="/images/guias/fpc/detalle-contactos.webp" alt="Detalle de los contactos y pistas en el extremo de un flex, observado bajo microscopio." width={1440} height={1080} sizes="(max-width: 767px) calc(100vw - 32px), 760px" className="h-auto w-full rounded-xl" />
          <figcaption className="text-sm leading-6 text-tc-ash">Acercamiento al extremo del flex. El aumento permite examinar detalles de los contactos y las uniones que no se distinguen a simple vista.</figcaption>
        </figure>
      </section>
      <section id="diagnostico" className="scroll-mt-24 space-y-5">
        <h2 className="tc-heading !text-2xl flex items-start gap-3"><BsSearch aria-hidden className="mt-1 shrink-0 text-tc-link" />¿Qué revisamos con el microscopio?</h2>
        <p className="leading-7 text-tc-ash">El microscopio permite observar los contactos, el cuerpo del conector y las zonas donde se une al circuito. Esa inspección ayuda a localizar daños visibles y a decidir dónde continuar las comprobaciones.</p>
        <p className="leading-7 text-tc-ash">Pero una foto no muestra por sí sola si todas las líneas conducen correctamente. Para distinguir una falla del flex de una falla en la placa hay que relacionar lo observado con las mediciones y con el comportamiento del equipo. El objetivo es identificar dónde se interrumpe o altera la conexión antes de elegir el trabajo.</p>
      </section>
      <section id="limpieza" className="scroll-mt-24 space-y-5">
        <h2 className="tc-heading !text-2xl flex items-start gap-3"><BsTools aria-hidden className="mt-1 shrink-0 text-tc-link" />¿Limpiar el conector alcanza para repararlo?</h2>
        <p className="leading-7 text-tc-ash">Puede ser parte del trabajo cuando hay suciedad o residuos que interfieren con el contacto. Después de limpiar hay que volver a inspeccionar y comprobar la conexión.</p>
        <p className="leading-7 text-tc-ash">La limpieza no reconstruye una pista cortada, un contacto roto ni una unión desprendida. Si existe alguno de esos daños, corresponde evaluar otra intervención.</p>
        <figure className="space-y-3">
          <video controls playsInline preload="none" width={1280} height={720} poster={FPC_GUIDE.poster} aria-label="Limpieza del conector de un flex bajo microscopio" aria-describedby="fpc-video-caption" className="h-auto w-full rounded-xl bg-tc-charcoal">
            <source src={FPC_GUIDE.video} type="video/mp4" />
            <track kind="descriptions" src="/videos/guias/fpc/limpieza-conector-flex.vtt" srcLang="es" label="Descripción en español" />
            Tu navegador no reproduce este video. <a href={FPC_GUIDE.video}>Abrir el video de limpieza del conector</a>.
          </video>
          <figcaption id="fpc-video-caption" className="text-sm leading-6 text-tc-ash">Fragmento de 25 segundos del trabajo sobre el conector de un flex. Se muestra una etapa del proceso; el video no documenta el diagnóstico completo ni la prueba final del equipo.</figcaption>
          <p className="text-sm leading-6 text-tc-ash">Video sin audio. Bajo el microscopio, un cepillo trabaja sobre el conector del extremo de un flex.</p>
        </figure>
      </section>
      <section id="reparacion" className="scroll-mt-24 space-y-5">
        <h2 className="tc-heading !text-2xl flex items-start gap-3"><BsTools aria-hidden className="mt-1 shrink-0 text-tc-link" />¿Cuándo se cambia el flex y cuándo se trabaja sobre la placa?</h2>
        <p className="leading-7 text-tc-ash">Si el daño está limitado al flexible y los conectores de las placas están en condiciones, el arreglo es <Link href="/reparaciones/cambio-flex-caba" className="tc-link underline underline-offset-4">cambiar el flex</Link> por uno compatible.</p>
        <p className="leading-7 text-tc-ash">Si el problema está en un conector soldado a la placa, cambiar solamente el flex no lo resuelve. Hay que evaluar el estado del conector, sus puntos de soldadura y las pistas de esa zona. Según el daño, puede requerirse un trabajo de microsoldadura.</p>
        <p className="leading-7 text-tc-ash">Son intervenciones distintas, con presupuestos y plazos que dependen del equipo y del diagnóstico. Una falla localizada en la conexión tampoco implica automáticamente que haya que reemplazar la placa completa.</p>
        <p className="leading-7 text-tc-ash">Podés conocer cómo recibimos y evaluamos estos trabajos en <Link href="/reparaciones/reparacion-placa-caba" className="tc-link underline underline-offset-4">diagnóstico y reparación de placa</Link>.</p>
      </section>
      <section id="resoldadura" className="scroll-mt-24 space-y-5">
        <p className="tc-eyebrow">Dentro del laboratorio · Video del proceso</p>
        <h2 className="tc-heading !text-2xl flex items-start gap-3"><BsTools aria-hidden className="mt-1 shrink-0 text-tc-link" />¿Qué hacemos al resoldar un conector FPC?</h2>
        <p className="leading-7 text-tc-ash">Cuando el diagnóstico localiza el problema en las uniones de soldadura y el conector puede recuperarse, se trabaja sobre esas uniones bajo microscopio. La resoldadura busca restablecer el contacto eléctrico y la sujeción del conector.</p>
        <p className="leading-7 text-tc-ash">Antes se evalúan los contactos, las pistas y los puntos donde se fija la pieza. Si hay contactos rotos, pistas levantadas o un cuerpo de conector dañado, resoldar por sí solo puede no alcanzar: puede hacer falta reemplazar el conector o reconstruir la conexión afectada.</p>
        <figure className="space-y-3">
          <video controls playsInline preload="none" width={1280} height={720} poster="/images/guias/fpc/resoldadura-conector-poster.jpg" aria-label="Resoldadura de un conector FPC bajo microscopio" aria-describedby="fpc-resoldadura-caption" className="h-auto w-full rounded-xl bg-tc-charcoal">
            <source src="/videos/guias/fpc/resoldadura-conector-fpc.mp4" type="video/mp4" />
            <track kind="descriptions" src="/videos/guias/fpc/resoldadura-conector-fpc.vtt" srcLang="es" label="Descripción en español" />
            Tu navegador no reproduce este video. <a href="/videos/guias/fpc/resoldadura-conector-fpc.mp4">Abrir el video de resoldadura</a>.
          </video>
          <figcaption id="fpc-resoldadura-caption" className="text-sm leading-6 text-tc-ash">Resoldadura del conector montado en placa, bajo microscopio. Fragmento de 50 segundos del trabajo en el laboratorio, sin audio.</figcaption>
          <p className="text-sm leading-6 text-tc-ash">Se observa la herramienta trabajando junto a las uniones del conector. El fragmento muestra la intervención; las mediciones y la comprobación funcional se realizan por separado.</p>
        </figure>
        <ol className="grid gap-5 rounded-[28px] bg-tc-charcoal p-5 sm:grid-cols-3 sm:p-7">
          <li><BsSearch aria-hidden className="mb-3 text-2xl text-tc-link" /><h3 className="font-semibold">1. Localizar</h3><p className="mt-2 text-sm leading-6 text-tc-ash">Relacionar el síntoma con la inspección y las mediciones.</p></li>
          <li><BsTools aria-hidden className="mb-3 text-2xl text-tc-link" /><h3 className="font-semibold">2. Intervenir</h3><p className="mt-2 text-sm leading-6 text-tc-ash">Resoldar o reemplazar según el estado real de la conexión.</p></li>
          <li><BsCheckCircle aria-hidden className="mb-3 text-2xl text-tc-link" /><h3 className="font-semibold">3. Comprobar</h3><p className="mt-2 text-sm leading-6 text-tc-ash">Revisar las uniones y probar la función que fallaba.</p></li>
        </ol>
      </section>
      <section id="resultado" className="scroll-mt-24 space-y-5">
        <h2 className="tc-heading !text-2xl flex items-start gap-3"><BsCheckCircle aria-hidden className="mt-1 shrink-0 text-tc-link" />¿Cómo se comprueba el resultado?</h2>
        <p className="leading-7 text-tc-ash">La revisión no termina cuando el conector queda colocado. Hay que comprobar la función que fallaba y las funciones relacionadas con esa conexión en el modelo intervenido.</p>
        <p className="leading-7 text-tc-ash">Si el problema era intermitente, una comprobación aislada puede no ser suficiente para darlo por resuelto. El resultado se evalúa sobre el equipo y su falla concreta, no solamente por cómo se ve la pieza después del trabajo.</p>
        <figure className="grid items-center gap-6 rounded-[28px] bg-tc-charcoal p-5 sm:grid-cols-[220px_1fr] sm:p-7">
          <video controls playsInline preload="none" width={576} height={1024} poster="/images/guias/fpc/comprobacion-equipo-poster.jpg" aria-label="Comprobación de la pantalla del equipo en el taller" aria-describedby="fpc-comprobacion-caption" className="mx-auto h-auto w-full max-w-[220px] rounded-xl">
            <source src="/videos/guias/fpc/comprobacion-equipo.mp4" type="video/mp4" />
            <track kind="descriptions" src="/videos/guias/fpc/comprobacion-equipo.vtt" srcLang="es" label="Descripción en español" />
            Tu navegador no reproduce este video. <a href="/videos/guias/fpc/comprobacion-equipo.mp4">Abrir la comprobación del equipo</a>.
          </video>
          <figcaption id="fpc-comprobacion-caption" className="space-y-3"><BsCheckCircle aria-hidden className="text-3xl text-tc-link" /><p className="text-xl font-semibold">Volver al equipo completo</p><p className="text-sm leading-6 text-tc-ash">En este fragmento del taller se observa el teléfono encendido y la interacción con su pantalla. Es una parte de la comprobación: no muestra todas las pruebas de carga, señal ni estabilidad.</p><p className="text-sm text-tc-ash">13 segundos · Sin audio</p></figcaption>
        </figure>
      </section>
      <section id="consulta" className="scroll-mt-24 space-y-5">
        <h2 className="tc-heading !text-2xl flex items-start gap-3"><BsPhone aria-hidden className="mt-1 shrink-0 text-tc-link" />¿Qué datos conviene tener para consultar?</h2>
        <p className="leading-7 text-tc-ash">Contanos la marca y el modelo, qué dejó de funcionar y si el problema ocurre siempre o aparece por momentos. Sumá si hubo un golpe, contacto con líquido o una reparación previa. Si ya se cambió el pin, la placa de carga o el flex, ese dato también sirve.</p>
        <p className="leading-7 text-tc-ash">No hace falta abrir el teléfono ni enviarnos contraseñas para hacer la primera consulta.</p>
        <p className="leading-7 text-tc-ash">En Team Celular recibimos equipos en <strong>Paraguay 2451, Recoleta</strong>, y <strong>Amenábar 2032, Belgrano</strong>. La revisión permite confirmar qué está fallando y qué trabajo corresponde antes de reparar.</p>
        <TrackedCtaLink href="/presupuesto-reparacion#solicitar-presupuesto" ctaName="fpc_guide_budget" ctaLocation="fpc_guide_end" ctaVariant="primary" className="tc-btn tc-btn-primary">Consultar por la falla de mi celular</TrackedCtaLink>
      </section>
    </article>
  );
}
