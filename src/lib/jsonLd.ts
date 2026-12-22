/** El contenido del catálogo no debe poder cerrar la etiqueta script. */
export function serializeJsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}

/** FAQPage de las mismas preguntas que se ven en la página. */
export function faqPageJsonLd(items: { question: string; answer: string }[], inLanguage = "es-AR") {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage,
    mainEntity: items.map(({ question, answer }) => ({
      "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };
}
