import Link from "next/link";

const featuredDishes = [
  {
    name: "Charred Octopus",
    description: "Smoked paprika, fingerling potatoes, lemon confit",
    price: "$24",
  },
  {
    name: "Saffron Lobster Risotto",
    description: "Butter-poached lobster, preserved citrus, herbs",
    price: "$39",
  },
  {
    name: "Wood-Fired Cauliflower",
    description: "Tahini crema, pomegranate, toasted almonds",
    price: "$18",
  },
  {
    name: "Chocolate Sea Salt Tart",
    description: "Cacao nib crust, orange cream, burnt caramel",
    price: "$14",
  },
];

const schedule = [
  "Mon - Thu: 5:00 PM - 10:00 PM",
  "Fri - Sat: 5:00 PM - 11:30 PM",
  "Sunday Brunch: 10:00 AM - 2:30 PM",
];

export default function Home() {
  return (
    <main className="relative overflow-hidden bg-[var(--color-ink)] text-[var(--color-cream)]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(214,139,75,0.35),_transparent_45%),radial-gradient(circle_at_20%_20%,_rgba(38,74,68,0.45),_transparent_35%)]" />

      <section className="relative mx-auto flex min-h-screen w-[min(1100px,92vw)] flex-col justify-center py-28">
        <p className="mb-4 text-sm tracking-[0.35em] text-[var(--color-accent)] uppercase">
          Saffron Table
        </p>
        <h1 className="font-display max-w-3xl text-5xl leading-[1.05] sm:text-6xl md:text-7xl">
          Coastal flavors, fire-led cooking, and nights worth lingering over.
        </h1>
        <p className="mt-8 max-w-2xl text-lg text-[var(--color-muted)] sm:text-xl">
          Seasonal tasting plates, craft cocktails, and a warm room designed for
          long conversations.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link
            href="/reservations"
            className="rounded-full bg-[var(--color-accent)] px-7 py-3 text-sm font-semibold tracking-wide text-[var(--color-ink)] transition hover:-translate-y-0.5"
          >
            Book a Table
          </Link>
          <Link
            href="/menu"
            className="rounded-full border border-[var(--color-muted)] px-7 py-3 text-sm font-semibold tracking-wide text-[var(--color-cream)] transition hover:border-[var(--color-accent)]"
          >
            View Menu
          </Link>
        </div>
      </section>

      <section className="relative border-y border-white/10 bg-black/25 py-20">
        <div className="mx-auto w-[min(1100px,92vw)]">
          <div className="mb-10 flex items-end justify-between gap-4">
            <h2 className="font-display text-4xl sm:text-5xl">Featured Menu</h2>
            <p className="text-sm tracking-[0.2em] text-[var(--color-muted)] uppercase">
              Spring 2026
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {featuredDishes.map((dish) => (
              <article
                key={dish.name}
                className="rounded-2xl border border-white/10 bg-white/5 p-6 transition hover:border-[var(--color-accent)]"
              >
                <div className="mb-2 flex items-baseline justify-between gap-3">
                  <h3 className="font-display text-2xl">{dish.name}</h3>
                  <span className="text-[var(--color-accent)]">{dish.price}</span>
                </div>
                <p className="text-[var(--color-muted)]">{dish.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="relative mx-auto grid w-[min(1100px,92vw)] gap-10 py-20 md:grid-cols-[1.2fr_1fr]">
        <div>
          <h2 className="font-display text-4xl sm:text-5xl">Our Story</h2>
          <p className="mt-6 max-w-xl text-lg text-[var(--color-muted)]">
            Inspired by harborside kitchens across the Mediterranean, Saffron
            Table brings market-fresh ingredients to the flame. Every plate is
            built around texture, smoke, and bright seasonal acidity.
          </p>
        </div>
        <div className="rounded-3xl border border-white/10 bg-[var(--color-deep)] p-8">
          <h3 className="font-display text-2xl">Hours</h3>
          <ul className="mt-4 space-y-3 text-[var(--color-muted)]">
            {schedule.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="mt-8 text-sm tracking-wide text-[var(--color-accent)] uppercase">
            214 Harbor Lane, Seattle
          </p>
        </div>
      </section>

      <section className="relative border-t border-white/10 py-20">
        <div className="mx-auto w-[min(1100px,92vw)] rounded-3xl bg-[var(--color-cream)] p-8 text-[var(--color-ink)] md:p-12">
          <h2 className="font-display text-4xl sm:text-5xl">Reservations</h2>
          <p className="mt-4 max-w-2xl text-lg text-black/70">
            Reserve online or call +1 (206) 555-0184. Private dining available
            for up to 24 guests.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="tel:+12065550184"
              className="rounded-full bg-[var(--color-ink)] px-7 py-3 text-sm font-semibold tracking-wide text-[var(--color-cream)]"
            >
              Call Now
            </a>
            <a
              href="mailto:reservations@saffrontable.com"
              className="rounded-full border border-[var(--color-ink)] px-7 py-3 text-sm font-semibold tracking-wide"
            >
              Email Reservations
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
