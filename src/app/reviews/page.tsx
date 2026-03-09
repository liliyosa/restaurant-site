const reviews = [
  {
    author: "Eleanor V.",
    source: "Yelp",
    content: "An absolute gem. The Charred Octopus was cooked to perfection, and the atmosphere felt like a warm, intimate gathering. Can't wait to return.",
  },
  {
    author: "James P.",
    source: "Google",
    content: "The Saffron Lobster Risotto is a must-try. Rich, flavorful, and utterly decadent. The service was impeccable, and the cocktail list is inventive and delicious.",
  },
  {
    author: "Samantha K.",
    source: "Resy",
    content: "We came for a special occasion, and Saffron Table did not disappoint. The staff went above and beyond to make our night memorable. Every dish was a work of art.",
  },
    {
    author: "David L.",
    source: "Eater",
    content: "Finally, a restaurant that lives up to the hype. The fire-led cooking is more than a gimmick; it imparts a beautiful, subtle smokiness to everything. A top-tier dining experience.",
  },
];

export default function ReviewsPage() {
  return (
    <main className="relative overflow-hidden bg-[var(--color-ink)] text-[var(--color-cream)]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(214,139,75,0.35),_transparent_45%),radial-gradient(circle_at_20%_20%,_rgba(38,74,68,0.45),_transparent_35%)]" />

      <section className="relative mx-auto w-[min(1100px,92vw)] py-20 sm:py-28">
        <h1 className="font-display text-center text-5xl leading-[1.05] sm:text-6xl md:text-7xl">
          What Our Guests Are Saying
        </h1>

        <div className="mt-16 grid gap-8 md:grid-cols-2">
            {reviews.map((review) => (
              <blockquote
                key={review.author}
                className="rounded-2xl border border-white/10 bg-white/5 p-8 transition hover:border-[var(--color-accent)]"
              >
                <p className="text-lg text-[var(--color-muted)]">"{review.content}"</p>
                <footer className="mt-6">
                    <p className="font-display text-xl">{review.author}</p>
                    <p className="text-sm tracking-wide text-[var(--color-accent)] uppercase">{review.source}</p>
                </footer>
              </blockquote>
            ))}
        </div>
      </section>
    </main>
  );
}
