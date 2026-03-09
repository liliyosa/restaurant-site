import Link from "next/link";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/about", label: "About" },
  { href: "/reservations", label: "Reservations" },
  { href: "/order-online", label: "Order Online" },
  { href: "/reviews", label: "Reviews" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  return (
    <header className="absolute top-0 left-0 w-full z-10">
      <nav className="mx-auto flex w-[min(1100px,92vw)] items-center justify-between py-6">
        <Link href="/" className="font-display text-2xl font-semibold text-[var(--color-cream)]">
          Saffron Table
        </Link>
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[var(--color-muted)] transition hover:text-[var(--color-accent)]"
            >
              {link.label}
            </Link>
          ))}
        </div>
        {/* Mobile menu button could be added here */}
      </nav>
    </header>
  );
}
