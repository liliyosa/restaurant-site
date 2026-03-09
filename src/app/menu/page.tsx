const appetizers = [
  {
    name: "Charred Octopus",
    description: "Smoked paprika, fingerling potatoes, lemon confit",
    price: "$24",
  },
  {
    name: "Burrata with Roasted Grapes",
    description: "Prosciutto, basil, aged balsamic",
    price: "$19",
  },
  {
    name: "Spicy Tuna Tartare",
    description: "Avocado, radish, crispy shallots",
    price: "$22",
  },
    {
    name: "Wood-Fired Cauliflower",
    description: "Tahini crema, pomegranate, toasted almonds",
    price: "$18",
  },
];

const mainCourses = [
    {
    name: "Saffron Lobster Risotto",
    description: "Butter-poached lobster, preserved citrus, herbs",
    price: "$39",
  },
  {
    name: "48-Hour Short Rib",
    description: "Creamy polenta, gremolata, red wine jus",
    price: "$42",
  },
  {
    name: "Pan-Seared Scallops",
    description: "Sunchoke purée, brown butter, capers",
    price: "$38",
  },
  {
    name: "Mushroom & Truffle Pappardelle",
    description: "Wild mushrooms, black truffle, parmesan",
    price: "$32",
  },
];

const desserts = [
  {
    name: "Chocolate Sea Salt Tart",
    description: "Cacao nib crust, orange cream, burnt caramel",
    price: "$14",
  },
  {
    name: "Olive Oil Cake",
    description: "Mascarpone, citrus segments, honeycomb",
    price: "$12",
  },
];

export default function MenuPage() {
  return (
    <main className="relative overflow-hidden bg-[var(--color-ink)] text-[var(--color-cream)]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(214,139,75,0.35),_transparent_45%),radial-gradient(circle_at_20%_20%,_rgba(38,74,68,0.45),_transparent_35%)]" />

      <section className="relative mx-auto w-[min(1100px,92vw)] py-20 sm:py-28">
        <div className="mb-10 flex items-end justify-between gap-4">
            <h1 className="font-display text-5xl leading-[1.05] sm:text-6xl md:text-7xl">
              Our Menu
            </h1>
            <p className="text-sm tracking-[0.2em] text-[var(--color-muted)] uppercase">
              Spring 2026
            </p>
        </div>

        <div className="space-y-16">
            <div>
                <h2 className="font-display text-4xl sm:text-5xl mb-8">Appetizers</h2>
                <div className="grid gap-4 md:grid-cols-2">
                    {appetizers.map((dish) => (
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

            <div>
                <h2 className="font-display text-4xl sm:text-5xl mb-8">Main Courses</h2>
                <div className="grid gap-4 md:grid-cols-2">
                    {mainCourses.map((dish) => (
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

            <div>
                <h2 className="font-display text-4xl sm:text-5xl mb-8">Desserts</h2>
                <div className="grid gap-4 md:grid-cols-2">
                    {desserts.map((dish) => (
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
        </div>
      </section>
    </main>
  );
}
