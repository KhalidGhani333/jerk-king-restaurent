"use client";

import { useState } from "react";

const inputClasses =
  "w-full border border-cream/20 bg-cream/5 px-4 py-3.5 font-body text-sm text-cream outline-none placeholder:text-cream/35 focus-visible:border-gold";

export function FranchiseForm() {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="border border-gold/30 bg-gold/5 p-8 text-center sm:p-12">
        <p className="font-display text-2xl font-extrabold uppercase tracking-tight text-gold">
          Inquiry received
        </p>
        <p className="mt-3 font-body text-sm text-cream/60">
          This is a frontend demo - no inquiry was actually sent. Our
          franchising team would normally respond within a few business days.
        </p>
      </div>
    );
  }

  return (
    <form
      className="grid grid-cols-1 gap-5 sm:grid-cols-2"
      onSubmit={(e) => {
        e.preventDefault();
        setSubmitted(true);
      }}
    >
      <input required placeholder="Full name" className={inputClasses} />
      <input type="email" required placeholder="Email" className={inputClasses} />
      <input type="tel" placeholder="Phone" className={inputClasses} />
      <input placeholder="City / region of interest" className={inputClasses} />
      <div className="sm:col-span-2">
        <textarea
          rows={4}
          placeholder="Tell us about your background and why Jerk King"
          className={inputClasses}
        />
      </div>
      <div className="sm:col-span-2">
        <button
          type="submit"
          className="w-full rounded-[4px] bg-cream px-8 py-4 font-mono text-sm uppercase tracking-[0.1em] text-charcoal transition hover:bg-cream-dim sm:w-auto"
        >
          Submit Inquiry
        </button>
      </div>
    </form>
  );
}
