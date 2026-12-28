import type { ReactNode } from "react";
import Script from "next/script";
import JourneyAnalytics from "@/components/analytics/JourneyAnalytics";
import RevealOnView from "@/components/brand/RevealOnView";
import MainLayout from "@/components/layouts/MainLayout";
import SiteDocument from "@/components/layouts/SiteDocument";
import StructuredData from "@/components/seo/StructuredData";
import Plugins from "@/components/vercel/Plugins";
import { GA4_INIT_SCRIPT } from "@/lib/analytics/ga4";

/** Documento del sitio público. Cada layout raíz indica su idioma: Next no permite variar <html lang> por ruta. */
export default function SiteShell({ children, lang }: { readonly children: ReactNode; readonly lang: "es" | "en" }) {
    return (
        <SiteDocument lang={lang} head={
            <>
                <Script id="ga4" strategy="afterInteractive">
                    {GA4_INIT_SCRIPT}
                </Script>
                {/* ponytail: filtro por hostname y no NODE_ENV, `next start` local también es production. */}
                <Script id="microsoft-clarity" strategy="lazyOnload">
                    {`if (/(^|\\.)teamcelular\\.com$/.test(location.hostname)) (function(c,l,a,r,i,t,y){
    c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
    t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i+"?ref=bwt";
    y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
})(window, document, "clarity", "script", "y1c74jznnm");`}
                </Script>
            </>
        }>
            <StructuredData />
            <MainLayout>{children}</MainLayout>
            <Plugins />
            <JourneyAnalytics />
            <RevealOnView />
        </SiteDocument>
    );
}
