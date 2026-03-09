"use client";

import { useState } from "react";

export default function ReservationForm() {
  const [formData, setFormData] = useState({
    name: "",
    date: "",
    time: "",
    guests: 1,
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="text-center">
        <h3 className="font-display text-2xl text-black/80">Thank You, {formData.name}!</h3>
        <p className="mt-2 text-black/70">
          Your reservation for {formData.guests} {formData.guests > 1 ? "guests" : "guest"} on {formData.date} at {formData.time} is confirmed. We look forward to seeing you.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="mt-8 space-y-4">
      <h3 className="font-display text-3xl text-black/80">Book a Table Online</h3>
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-black/70">Full Name</label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
          className="mt-1 block w-full rounded-md border-black/20 bg-white/80 p-3 shadow-sm focus:border-[var(--color-accent)] focus:ring focus:ring-[var(--color-accent)] focus:ring-opacity-50"
        />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
            <label htmlFor="date" className="block text-sm font-medium text-black/70">Date</label>
            <input
            type="date"
            id="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            required
            className="mt-1 block w-full rounded-md border-black/20 bg-white/80 p-3 shadow-sm focus:border-[var(--color-accent)] focus:ring focus:ring-[var(--color-accent)] focus:ring-opacity-50"
            />
        </div>
        <div>
            <label htmlFor="time" className="block text-sm font-medium text-black/70">Time</label>
            <input
            type="time"
            id="time"
            name="time"
            value={formData.time}
            onChange={handleChange}
            required
            className="mt-1 block w-full rounded-md border-black/20 bg-white/80 p-3 shadow-sm focus:border-[var(--color-accent)] focus:ring focus:ring-[var(--color-accent)] focus:ring-opacity-50"
            />
        </div>
      </div>
      <div>
        <label htmlFor="guests" className="block text-sm font-medium text-black/70">Number of Guests</label>
        <input
          type="number"
          id="guests"
          name="guests"
          value={formData.guests}
          onChange={handleChange}
          min="1"
          max="24"
          required
          className="mt-1 block w-full rounded-md border-black/20 bg-white/80 p-3 shadow-sm focus:border-[var(--color-accent)] focus:ring focus:ring-[var(--color-accent)] focus:ring-opacity-50"
        />
      </div>
      <button
        type="submit"
        className="w-full rounded-full bg-[var(--color-ink)] px-7 py-3 text-sm font-semibold tracking-wide text-[var(--color-cream)] transition hover:-translate-y-0.5"
      >
        Confirm Reservation
      </button>
    </form>
  );
}
