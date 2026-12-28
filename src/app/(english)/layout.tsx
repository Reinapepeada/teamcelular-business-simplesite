import SiteShell from "@/components/layouts/SiteShell";

export { metadata, viewport } from "../(site)/layout";

export default function EnglishLayout({ children }: { readonly children: React.ReactNode }) {
    return <SiteShell lang="en">{children}</SiteShell>;
}
