"use client";

import { useState } from "react";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "submitted">("idle");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // Wire this up to your form handler / API route of choice.
    setStatus("submitted");
  }

  const inputClasses =
    "w-full px-4 py-3 rounded-btn border border-borderColor bg-white text-textPrimary text-sm placeholder:text-textSecondary focus:border-accent focus:outline-none transition-colors duration-300";

  if (status === "submitted") {
    return (
      <div className="border border-borderColor rounded-card p-8 text-center bg-section">
        <h3 className="font-heading font-semibold text-navy text-xl mb-2">
          Message sent
        </h3>
        <p className="text-textSecondary text-sm">
          Thanks for reaching out — our team will reply within one business
          day.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-navy mb-2">
            Name
          </label>
          <input id="name" name="name" type="text" required className={inputClasses} placeholder="Jane Cooper" />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-navy mb-2">
            Email
          </label>
          <input id="email" name="email" type="email" required className={inputClasses} placeholder="jane@company.com" />
        </div>
      </div>
      <div>
        <label htmlFor="subject" className="block text-sm font-medium text-navy mb-2">
          Subject
        </label>
        <input id="subject" name="subject" type="text" required className={inputClasses} placeholder="How can we help?" />
      </div>
      <div>
        <label htmlFor="message" className="block text-sm font-medium text-navy mb-2">
          Message
        </label>
        <textarea id="message" name="message" required rows={5} className={inputClasses} placeholder="Tell us a little about your project..." />
      </div>
      <button
        type="submit"
        className="w-full sm:w-auto px-8 py-3.5 rounded-btn bg-navy text-white font-medium text-[15px] transition-all duration-300 hover:bg-accent"
      >
        Send Message
      </button>
    </form>
  );
}
