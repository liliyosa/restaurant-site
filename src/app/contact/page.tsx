import ContactForm from "@/components/ContactForm";

const schedule = [
  "Mon - Thu: 5:00 PM - 10:00 PM",
  "Fri - Sat: 5:00 PM - 11:30 PM",
  "Sunday Brunch: 10:00 AM - 2:30 PM",
];

export default function ContactPage() {
  return (
    <main className="relative overflow-hidden bg-[var(--color-ink)] text-[var(--color-cream)] pt-24 sm:pt-32">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(214,139,75,0.35),_transparent_45%),radial-gradient(circle_at_20%_20%,_rgba(38,74,68,0.45),_transparent_35%)]" />

      <section className="relative mx-auto w-[min(1100px,92vw)] py-20 sm:py-28">
        <h1 className="font-display text-5xl leading-[1.05] sm:text-6xl md:text-7xl">
          Get In Touch
        </h1>
        <p className="mt-8 max-w-2xl text-lg text-[var(--color-muted)] sm:text-xl">
            For general inquiries, please use the form below. For reservations, please use the reservations page.
        </p>
        <div className="mt-12 grid gap-10 md:grid-cols-2">
            <div className="rounded-3xl border border-white/10 bg-[var(--color-deep)] p-8">
              <h2 className="font-display text-3xl mb-4">Contact Details</h2>
              <address className="not-italic">
                <p className="text-[var(--color-muted)]">214 Harbor Lane</p>
                <p className="text-[var(--color-muted)]">Seattle, WA 98101</p>
                <p className="mt-4">
                    <a href="tel:+12065550184" className="text-[var(--color-accent)] hover:underline">
                        +1 (206) 555-0184
                    </a>
                </p>
                <p>
                    <a href="mailto:info@saffrontable.com" className="text-[var(--color-accent)] hover:underline">
                        info@saffrontable.com
                    </a>
                </p>
              </address>
              <h3 className="font-display text-2xl mt-8">Hours</h3>
              <ul className="mt-4 space-y-3 text-[var(--color-muted)]">
                {schedule.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl border border-white/10 bg-[var(--color-deep)] p-8">
                <h2 className="font-display text-3xl mb-4">Send us a Message</h2>
                <ContactForm />
            </div>
        </div>
      </section>
    </main>
  );
}
