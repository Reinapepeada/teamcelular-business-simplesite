import HighIntentGuidePage from "@/components/seo/HighIntentGuidePage";
import RepairPriceTable from "@/components/seo/RepairPriceTable";
import BrandChargedPriceTable from "@/components/seo/BrandChargedPriceTable";
import BrandWorkshopNotes from "@/components/seo/BrandWorkshopNotes";
import { BRAND_CHARGED_PRICES } from "@/lib/modelScreenPrices";
import { BUSINESS_PROFILE } from "@/lib/businessProfile";
import { PLACA_REVISION_RANGE, PRICES_UPDATED_LABEL, formatArsPrice } from "@/lib/repairPrices";
import {
  type BrandGuideSlug,
  getBrandGuideConfig,
  SITE_URL,
} from "./brandGuideConfigs";

export default function BrandGuidePage({ slug }: { slug: BrandGuideSlug }) {
  const config = getBrandGuideConfig(slug);
  const charged = BRAND_CHARGED_PRICES[config.brand.toLowerCase()];

  return (
    <>
      {config.serviceJsonLd ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(config.serviceJsonLd) }}
        />
      ) : null}
    <HighIntentGuidePage
      siteUrl={SITE_URL}
      pagePath={config.pagePath}
      pageLabel={config.pageLabel}
      title={config.title}
      heroDescription={config.heroDescription}
      heroSummary={`Servicio técnico independiente de ${config.heroBrand} en CABA, no service oficial. Revisamos pantalla, batería, carga y placa en Recoleta y Belgrano. Contanos el modelo y qué le pasa para confirmar si podemos repararlo y qué repuesto necesita.`}
      commercialNote={`Revisión técnica sin placa: ${BUSINESS_PROFILE.reviewCost}, se descuenta si reparás. Revisión de placa: ${PLACA_REVISION_RANGE}, con informe en hasta 72 horas hábiles. Se cobra aunque no se repare y se descuenta si aceptás el arreglo. La reparación de placa lleva semanas; precio y plazo se confirman por escrito.`}
      badge={config.badge}
      readingTime={config.readingTime}
      publishedTime={config.publishedTime}
      modifiedTime={config.modifiedTime}
      imagePath={config.imagePath}
      articleAbout={config.articleAbout}
      heroPoints={config.heroPoints}
      symptomsTitle={config.symptomsTitle}
      symptomsDescription={config.symptomsDescription}
      symptoms={config.symptoms}
      diagnosisTitle={config.diagnosisTitle}
      diagnosisDescription={config.diagnosisDescription}
      diagnostics={config.diagnostics}
      planTitle={config.planTitle}
      planDescription={config.planDescription}
      planSteps={config.planSteps}
      planIsProcedure={false}
      faq={config.faq}
      relatedLinks={config.relatedLinks}
      whatsappText={config.whatsappText}
      priceTable={
        config.workshop || config.repairPrices?.length || charged ? (
          <>
            {config.workshop ? <BrandWorkshopNotes brand={config.brand} workshop={config.workshop} /> : null}
            {config.repairPrices?.length ? (
              <RepairPriceTable
                brand={config.brand}
                title={`¿Cuánto sale la pantalla y la batería de un ${config.brand}?`}
                prices={config.repairPrices}
                updatedLabel={PRICES_UPDATED_LABEL}
              />
            ) : null}
            {charged ? <BrandChargedPriceTable brand={config.brand} prices={charged} /> : null}
          </>
        ) : null
      }
      priceTablePosition="after-hero"
    />
    </>
  );
}
