import type { Metadata } from "next";
import SiteDocument, { siteViewport } from "@/components/layouts/SiteDocument";
import AdminLayout from "./AdminLayout";

export const metadata: Metadata = {
    title: "Administración | Team Celular",
    robots: { index: false, follow: false },
};

export const viewport = siteViewport;

export default function AdminRootLayout({ children }: { readonly children: React.ReactNode }) {
    return (
        <SiteDocument>
            <AdminLayout>{children}</AdminLayout>
        </SiteDocument>
    );
}
