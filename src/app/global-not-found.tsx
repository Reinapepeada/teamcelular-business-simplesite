import SiteDocument from "@/components/layouts/SiteDocument";
import NotFound, { metadata } from "./(site)/not-found";

export { metadata };

export default function GlobalNotFound() {
    return (
        <SiteDocument>
            <NotFound />
        </SiteDocument>
    );
}
