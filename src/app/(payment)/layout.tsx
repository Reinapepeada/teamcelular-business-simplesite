import type { Metadata } from "next";
import MainLayout from "@/components/layouts/MainLayout";
import SiteDocument, { siteViewport } from "@/components/layouts/SiteDocument";
import { getSiteUrl } from "@/lib/seoMetadata";

export const metadata: Metadata = {
    metadataBase: new URL(getSiteUrl()),
};

export const viewport = siteViewport;

export default function PaymentRootLayout({ children }: { readonly children: React.ReactNode }) {
    return (
        <SiteDocument>
            <MainLayout>{children}</MainLayout>
        </SiteDocument>
    );
}
