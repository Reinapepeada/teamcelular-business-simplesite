import Image from "next/image";
import { getGoogleReviews } from "@/lib/googleReviews";
import { StarRating } from "@/components/cards/GoogleReviewsAPI";

/** Caras, nota y enlace a las opiniones para el hero. La página tiene que incluir la sección #opiniones. */
export default async function HeroReviews() {
    // Misma lectura cacheada que la sección de opiniones: sin pedido extra.
    const place = await getGoogleReviews();
    if (!place) return null;
    // Las mismas reseñas de 5 estrellas que muestra la sección de opiniones, para poner caras junto a la nota.
    const faces = place.reviews.filter((review) => review.rating === 5).slice(0, 4);
    return (
        <div className="mt-7 flex items-center gap-4">
            {faces.length > 0 && (
                <span aria-hidden className="flex shrink-0 -space-x-3">
                    {faces.map((review) => review.profile_photo_url
                        ? <Image key={review.review_url} src={review.profile_photo_url} alt="" width={44} height={44} className="h-11 w-11 rounded-full object-cover ring-2 ring-tc-canvas" />
                        // Sin foto en Google, la inicial ocupa su lugar, como en Maps.
                        : <span key={review.review_url} className="flex h-11 w-11 items-center justify-center rounded-full bg-tc-action font-semibold text-tc-paper ring-2 ring-tc-canvas">{review.author_name.trim().charAt(0).toUpperCase()}</span>)}
                </span>
            )}
            <div className="min-w-0">
                <p className="flex items-center gap-2">
                    <span aria-hidden className="text-[22px] font-semibold leading-none tabular-nums text-tc-silk">{place.rating.toFixed(1).replace(".", ",")}</span>
                    <StarRating rating={place.rating} />
                </p>
                <a href="#opiniones" className="tc-link mt-1 inline-block text-[17px] underline-offset-4 hover:underline">
                    {place.user_ratings_total} reseñas en Google de Recoleta
                </a>
            </div>
        </div>
    );
}
