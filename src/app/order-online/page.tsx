import NotifyForm from "@/components/NotifyForm";

export default function OrderOnlinePage() {
  return (
    <main className="relative overflow-hidden bg-[var(--color-ink)] text-[var(--color-cream)] pt-24 sm:pt-32">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(214,139,75,0.35),_transparent_45%),radial-gradient(circle_at_20%_20%,_rgba(38,74,68,0.45),_transparent_35%)]" />

      <section className="relative mx-auto flex min-h-screen w-[min(1100px,92vw)] flex-col justify-center py-28 text-center">
        <h1 className="font-display max-w-3xl mx-auto text-5xl leading-[1.05] sm:text-6xl md:text-7xl">
          Coming Soon
        </h1>
        <p className="mt-8 max-w-2xl mx-auto text-lg text-[var(--color-muted)] sm:text-xl">
          Our online ordering system is launching soon. Be the first to know when you can enjoy your Saffron Table favorites from home.
        </p>
        <NotifyForm />
      </section>
    </main>
  );
}
