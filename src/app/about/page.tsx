export default function AboutPage() {
  return (
    <main className="relative overflow-hidden bg-[var(--color-ink)] text-[var(--color-cream)]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(214,139,75,0.35),_transparent_45%),radial-gradient(circle_at_20%_20%,_rgba(38,74,68,0.45),_transparent_35%)]" />

      <section className="relative mx-auto w-[min(1100px,92vw)] py-20 sm:py-28">
        <h1 className="font-display max-w-3xl text-5xl leading-[1.05] sm:text-6xl md:text-7xl">
          Our Story
        </h1>
        <div className="mt-12 grid gap-10 md:grid-cols-[1.2fr_1fr]">
            <div>
              <p className="mt-6 max-w-xl text-lg text-[var(--color-muted)]">
                Inspired by harborside kitchens across the Mediterranean, Saffron
                Table brings market-fresh ingredients to the flame. Every plate is
                built around texture, smoke, and bright seasonal acidity.
              </p>
              <p className="mt-6 max-w-xl text-lg text-[var(--color-muted)]">
                Our founder, Chef Anya Sharma, grew up in a coastal village where the daily catch and seasonal harvests dictated the evening meal. After training in renowned kitchens in Lisbon and Athens, she brought her vision to life here, creating a space that feels both timeless and vibrantly modern.
              </p>
              <p className="mt-6 max-w-xl text-lg text-[var(--color-muted)]">
                At Saffron Table, we believe that dining is a shared experience. Our open kitchen, communal tables, and warm, inviting atmosphere are all designed to foster connection and conversation. We invite you to join us and become part of our story.
              </p>
            </div>
            <div className="flex items-center justify-center">
                <img src="/file.svg" alt="Chef Anya Sharma" className="rounded-3xl border border-white/10" />
            </div>
        </div>
      </section>
    </main>
  );
}
