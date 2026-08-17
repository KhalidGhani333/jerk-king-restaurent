"use client";

import { useState } from "react";

const inputClasses =
  "w-full border border-charcoal/20 bg-white/50 px-4 py-3.5 font-body text-sm outline-none placeholder:text-charcoal/40 focus-visible:border-gold";

export function ContactForm({ presetSubject }: { presetSubject: string }) {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="border border-green/30 bg-green/5 p-8 text-center sm:p-12">
        <p className="font-display text-2xl font-extrabold uppercase tracking-tight text-green-dark">
          Message sent
        </p>
        <p className="mt-3 font-body text-sm text-charcoal/60">
          This is a frontend demo - no message was actually sent.
        </p>
      </div>
    );
  }

  return (
    <form
      key={presetSubject}
      className="grid grid-cols-1 gap-5 sm:grid-cols-2"
      onSubmit={(e) => {
        e.preventDefault();
        setSubmitted(true);
      }}
    >
      <input required placeholder="Full name" className={inputClasses} />
      <input type="email" required placeholder="Email" className={inputClasses} />
      <div className="sm:col-span-2">
        <input defaultValue={presetSubject} placeholder="Subject" className={inputClasses} />
      </div>
      <div className="sm:col-span-2">
        <textarea rows={5} required placeholder="Message" className={inputClasses} />
      </div>
      <div className="sm:col-span-2">
        <button
          type="submit"
          className="w-full rounded-[4px] bg-charcoal px-8 py-4 font-mono text-sm uppercase tracking-[0.1em] text-cream transition hover:bg-ink sm:w-auto"
        >
          Send Message
        </button>
      </div>
    </form>
  );
}
