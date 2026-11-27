"use client";

import { useState, type FormEvent } from "react";

export default function Contact() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const submitContactForm = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") || "").trim();
    const phone = String(form.get("phone") || "").trim();
    const email = String(form.get("email") || "").trim();
    const service = String(form.get("service") || "").trim();
    const message = String(form.get("message") || "").trim();

    const formControls = Array.from(event.currentTarget.elements);
    for (const control of formControls) {
      if (control instanceof HTMLInputElement || control instanceof HTMLTextAreaElement || control instanceof HTMLSelectElement) {
        if (control.required) {
          const isEmpty = control.value.trim().length === 0;
          control.setCustomValidity(isEmpty ? "Please complete this field." : "");
        }
      }
    }

    if (!event.currentTarget.checkValidity()) {
      event.currentTarget.reportValidity();
      return;
    }

    const whatsappMessage =
      `Hello Piezowabe Energy, I would like to discuss a solar solution.\n\n` +
      `Name: ${name}\nPhone: ${phone}\nEmail: ${email}\nService: ${service}\nMessage: ${message}`;

    setIsSubmitted(true);
    event.currentTarget.reset();
    window.open(`https://wa.me/917668144354?text=${encodeURIComponent(whatsappMessage)}`, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="contact" className="relative isolate overflow-hidden border-t border-white/10 bg-gradient-to-br from-[#0d5a99]/25 via-[#c8ef45]/12 to-[#ffd43b]/14 px-4 py-20 text-white backdrop-blur-xl sm:px-6 lg:px-8 lg:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute -left-28 top-0 -z-10 h-72 w-72 rounded-full bg-blue-400/20 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-24 right-0 -z-10 h-80 w-80 rounded-full bg-amber-300/20 blur-3xl" />
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_0.85fr] lg:items-center">
        <div className="animate-fade-up">
          <p className="text-xs font-extrabold uppercase tracking-[0.24em] text-[#c9e65a]">Let us talk solar</p>
          <h2 className="mt-4 max-w-2xl text-4xl font-black leading-[1.05] tracking-[-0.035em] sm:text-5xl">Turn your roof into an asset.</h2>
          <p className="mt-5 max-w-xl leading-7 text-white/70">Call or message Piezowabe Energy to share what you have in mind. We will help discuss the next step for your site.</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="https://wa.me/917668144354?text=Hello%20Piezowabe%20Energy%2C%20I%20want%20to%20discuss%20a%20solar%20solution." target="_blank" rel="noreferrer" className="inline-flex min-h-14 items-center justify-center rounded-full bg-[#ffd43b] px-7 py-3 font-bold text-[#153128] shadow-[0_16px_40px_rgba(255,212,59,0.18)] transition hover:-translate-y-0.5 hover:bg-[#ffe169]">Message on WhatsApp <span className="ml-2">↗</span></a>
            <a href="tel:+919557872554" className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#c8ef45]/50 px-7 py-3 font-semibold text-white transition hover:border-[#c8ef45] hover:bg-[#c8ef45]/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c8ef45]">Call 95578 72554</a>
          </div>
        </div>
        <form onSubmit={submitContactForm} className="rounded-3xl border border-white/20 bg-white/[0.10] p-6 shadow-[0_24px_70px_rgba(1,20,48,0.30)] backdrop-blur-xl sm:p-8">
          <p className="text-xs font-extrabold uppercase tracking-[0.24em] text-[#c9e65a]">Send us an inquiry</p>
          <h3 className="mt-3 text-3xl font-black tracking-tight">Contact Form</h3>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <label className="block">
              <span className="mb-2 block text-sm font-bold">Your name</span>
              <input name="name" required maxLength={80} autoComplete="name" placeholder="Enter your name" className="h-12 w-full rounded-xl border border-white/15 bg-white/10 px-4 text-white outline-none placeholder:text-white/40 focus:border-[#c8ef45]" />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-bold">Phone number</span>
              <input name="phone" required type="tel" inputMode="tel" pattern="[0-9+() -]{8,18}" maxLength={18} autoComplete="tel" title="Enter a valid phone number" placeholder="+91 98765 43210" className="h-12 w-full rounded-xl border border-white/15 bg-white/10 px-4 text-white outline-none placeholder:text-white/40 focus:border-[#c8ef45]" />
            </label>
          </div>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <label className="block">
              <span className="mb-2 block text-sm font-bold">Email address</span>
              <input name="email" required type="email" maxLength={120} autoComplete="email" placeholder="you@email.com" className="h-12 w-full rounded-xl border border-white/15 bg-white/10 px-4 text-white outline-none placeholder:text-white/40 focus:border-[#c8ef45]" />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-bold">Interested service</span>
              <select name="service" required defaultValue="" className="h-12 w-full rounded-xl border border-white/15 bg-[#153b69] px-4 text-white outline-none focus:border-[#c8ef45]">
                <option value="" disabled>Select a service</option>
                <option value="Residential Solar">Residential Solar</option>
                <option value="Commercial Solar">Commercial Solar</option>
                <option value="EV Charging">EV Charging</option>
                <option value="Solar Maintenance">Solar Maintenance</option>
              </select>
            </label>
          </div>
          <label className="mt-4 block">
            <span className="mb-2 block text-sm font-bold">Your message</span>
            <textarea name="message" required maxLength={1000} rows={4} placeholder="Tell us about your solar requirement..." className="w-full resize-none rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-white outline-none placeholder:text-white/40 focus:border-[#c8ef45]" />
          </label>
          {isSubmitted && <p className="mt-4 text-sm font-semibold text-[#c9e65a]" role="status" aria-live="polite">Your inquiry is ready to send on WhatsApp.</p>}
          <button type="submit" className="mt-5 flex min-h-13 w-full items-center justify-center rounded-full bg-[#ffd43b] px-6 py-3.5 font-black text-[#153128] shadow-[0_16px_40px_rgba(255,212,59,0.18)] transition hover:-translate-y-0.5 hover:bg-[#ffe169]">
            Submit <span className="ml-2">↗</span>
          </button>
        </form>
      </div>
    </section>
  );
}
