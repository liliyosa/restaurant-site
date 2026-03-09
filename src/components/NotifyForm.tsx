"use client";

import { useState } from "react";

export default function NotifyForm() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="text-center">
        <h3 className="font-display text-2xl text-[var(--color-cream)]">Thank You!</h3>
        <p className="mt-2 text-[var(--color-muted)]">
          We will notify you at {email} when online ordering becomes available.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="mt-8 flex max-w-md mx-auto gap-4">
      <input
        type="email"
        name="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Enter your email"
        required
        className="flex-grow block w-full rounded-full border-white/20 bg-white/10 p-3 px-6 text-[var(--color-cream)] shadow-sm focus:border-[var(--color-accent)] focus:ring focus:ring-[var(--color-accent)] focus:ring-opacity-50"
      />
      <button
        type="submit"
        className="rounded-full bg-[var(--color-accent)] px-7 py-3 text-sm font-semibold tracking-wide text-[var(--color-ink)] transition hover:-translate-y-0.5"
      >
        Notify Me
      </button>
    </form>
  );
}
