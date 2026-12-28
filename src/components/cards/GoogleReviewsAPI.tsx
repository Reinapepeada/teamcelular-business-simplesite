import Image from "next/image";
import { FaRegStar, FaStar, FaStarHalfAlt } from "react-icons/fa";
import { getGoogleReviews } from "@/lib/googleReviews";
import { getBranch } from "@/lib/businessProfile";

export function StarRating({ rating }: { rating: number }) {
    return (
        <span role="img" aria-label={`${rating.toLocaleString("es-AR")} de 5 estrellas`} className="inline-flex gap-1 text-tc-warning">
            {[1, 2, 3, 4, 5].map(index => {
                const Icon = rating >= index ? FaStar : rating >= index - 0.5 ? FaStarHalfAlt : FaRegStar;
                return <Icon key={index} aria-hidden />;
            })}
        </span>
    );
}

export default async function GoogleReviewsAPI({ branch: slug = "recoleta" }: { branch?: "recoleta" | "belgrano" }) {
    const own = await getGoogleReviews(slug);
    // Si la ficha de esta sede no responde, van las de Recoleta, rotuladas como de Recoleta.
    const placeData = own ?? (slug === "recoleta" ? null : await getGoogleReviews("recoleta"));
    const branch = getBranch(slug);
    const source = !own && placeData ? getBranch("recoleta") : branch;
    const reviews = placeData?.reviews.filter(review => review.rating === 5).slice(0, 3) ?? [];

    return (
        <article className="space-y-8">
            <header className="flex flex-col gap-6 border-b border-tc-smoke pb-6 sm:flex-row sm:items-end sm:justify-between">
                <div>
                    <h2 className="tc-heading text-tc-paper">Reseñas en Google de {source.shortName}</h2>
                    <p className="mt-3 text-sm text-tc-ash">Sucursal {source.shortName}, {source.street}.{reviews.length > 0 && " Selección de reseñas de 5 estrellas. Consultá todas las opiniones en Google Maps."}</p>
                </div>
                {placeData && (
                    <p className="flex shrink-0 items-center gap-4 text-tc-silk">
                        <span className="font-display text-[4rem] font-semibold leading-none tabular-nums">{placeData.rating.toFixed(1).replace(".", ",")}</span>
                        {/* Sin este espacio, un lector de texto une "4,9" con "423 reseñas". */}
                        {" "}
                        <span className="flex flex-col gap-1">
                            <StarRating rating={placeData.rating} />
                            <span>{placeData.user_ratings_total} reseñas</span>
                        </span>
                    </p>
                )}
            </header>

            {reviews.length > 0 && (
                <div className="divide-y divide-tc-smoke">
                    {reviews.map((review, index) => (
                        <article key={`${review.review_url}-${index}`} className="grid min-w-0 gap-4 py-6 first:pt-0 md:grid-cols-[15rem_minmax(0,1fr)] md:gap-10">
                            {review.text.length > 220 ? (
                                <details className="group text-[17px] leading-relaxed text-tc-ash">
                                    <summary className="min-h-11 cursor-pointer rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-tc-action">
                                        <span className="group-open:hidden">{review.text.slice(0, 220).replace(/\s+\S*$/, "")}… </span>
                                        <span className="tc-link underline underline-offset-4">Leer reseña completa</span>
                                    </summary>
                                    <blockquote cite={review.review_url}><p className="mt-3 whitespace-pre-line break-words">{review.text}</p></blockquote>
                                </details>
                            ) : <blockquote cite={review.review_url}><p className="whitespace-pre-line break-words text-[17px] leading-relaxed text-tc-ash">{review.text}</p></blockquote>}
                            <div className="flex min-w-0 flex-col gap-2 md:order-first">
                                <div className="flex items-center gap-3">
                                    {review.profile_photo_url
                                        ? <Image src={review.profile_photo_url} alt={review.author_name} width={40} height={40} className="h-10 w-10 shrink-0 rounded-full object-cover" />
                                        // Sin foto en Google, la inicial ocupa su lugar, como en Maps.
                                        : <span aria-hidden className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-tc-charcoal font-semibold text-tc-silk">{review.author_name.trim().charAt(0).toUpperCase()}</span>}
                                    <div className="min-w-0">
                                        <p className="break-words font-semibold text-tc-paper">
                                            {review.author_url ? <a data-analytics-tracked="true" href={review.author_url} target="_blank" rel="noopener noreferrer" className="tc-link underline underline-offset-4">{review.author_name}</a> : review.author_name}
                                        </p>
                                        {review.relative_time_description && <p className="mt-1 text-xs text-tc-ash">{review.relative_time_description}</p>}
                                    </div>
                                </div>
                                <StarRating rating={review.rating} />
                                <a data-analytics-tracked="true" href={review.review_url} target="_blank" rel="noopener noreferrer" className="tc-link inline-flex min-h-11 items-center text-sm underline underline-offset-4">Ver reseña original</a>
                            </div>
                        </article>
                    ))}
                </div>
            )}

            <footer className="flex flex-wrap items-center gap-x-5 gap-y-3">
                <p translate="no" className="whitespace-nowrap text-sm font-normal not-italic tracking-normal text-tc-paper">Google Maps</p>
                <a data-analytics-tracked="true" href={branch.mapUrl} target="_blank" rel="noopener noreferrer" className="tc-btn tc-btn-ghost">Ver reseñas de {branch.shortName} en Google Maps</a>
            </footer>
        </article>
    );
}
