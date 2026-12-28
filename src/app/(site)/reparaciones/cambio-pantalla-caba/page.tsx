import Link from "next/link";
import ServiceLandingPage, {
  buildServiceMetadata,
} from "../serviceLanding";
import { SERVICE_CONFIGS } from "../serviceConfigs";
import DeliveryTimes from "@/components/seo/DeliveryTimes";

const config = SERVICE_CONFIGS["cambio-pantalla-caba"];

export const metadata = buildServiceMetadata(config);

export default function CambioPantallaCabaPage() {
  return (
    <ServiceLandingPage config={config}>
      <DeliveryTimes repair="screen" />
      <p className="tc-section !pt-0">
        <Link href="/reparaciones/cambio-bateria-iphone-caba" className="tc-link inline-flex min-h-11 items-center text-[17px]">
          Cambiar también la batería del iPhone: precio por modelo ›
        </Link>
      </p>
    </ServiceLandingPage>
  );
}
