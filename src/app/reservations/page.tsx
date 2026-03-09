import ReservationForm from "@/components/ReservationForm";

export default function ReservationsPage() {
  return (
    <main className="relative overflow-hidden bg-[var(--color-ink)] text-[var(--color-cream)] pt-24 sm:pt-32">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(214,139,75,0.35),_transparent_45%),radial-gradient(circle_at_20%_20%,_rgba(38,74,68,0.45),_transparent_35%)]" />
      <section className="relative mx-auto flex min-h-screen w-[min(1100px,92vw)] flex-col justify-center py-28">
        <div className="mx-auto w-[min(1200px,92vw)] rounded-3xl bg-[var(--color-cream)] p-8 text-[var(--color-ink)] md:p-12">
            <div className="grid md:grid-cols-2 md:gap-12">
                <div className="max-w-md">
                    <h1 className="font-display text-5xl leading-[1.05] sm:text-6xl">Reservations</h1>
                    <p className="mt-4 text-lg text-black/70">
                        We recommend booking in advance, especially for weekend dining. For parties larger than 8, please call to confirm availability.
                    </p>
                    <p className="mt-4 text-lg text-black/70">
                        Private dining is available for up to 24 guests, perfect for celebrations, client dinners, and intimate events. Email us for inquiries.
                    </p>
                     <div className="mt-8 flex flex-wrap gap-4">
                        <a
                        href="tel:+12065550184"
                        className="rounded-full bg-[var(--color-ink)] px-7 py-3 text-sm font-semibold tracking-wide text-[var(--color-cream)] transition hover:-translate-y-0.5"
                        >
                        Call to Book
                        </a>
                        <a
                        href="mailto:reservations@saffrontable.com"
                        className="rounded-full border border-[var(--color-ink)] px-7 py-3 text-sm font-semibold tracking-wide"
                        >
                        Email for Events
                        </a>
                    </div>
                </div>
                <div>
                    <ReservationForm />
                </div>
            </div>
        </div>
      </section>
    </main>
  );
}
