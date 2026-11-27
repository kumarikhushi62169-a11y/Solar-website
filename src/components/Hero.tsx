"use client";

import Image from "next/image";
import { useState, type FormEvent } from "react";

export default function Hero() {
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);

  const submitQuote = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") || "").trim();
    const phone = String(form.get("phone") || "").trim();
    const requirement = String(form.get("requirement") || "").trim();

    const formControls = Array.from(event.currentTarget.elements);
    for (const control of formControls) {
      if (control instanceof HTMLInputElement || control instanceof HTMLTextAreaElement) {
        if (control.required) {
          control.setCustomValidity(control.value.trim() ? "" : "Please complete this field.");
        }
      }
    }

    if (!event.currentTarget.checkValidity()) {
      event.currentTarget.reportValidity();
      return;
    }

    const message =
      `Hello Piezowabe Energy, I want a free solar quote.\n\n` +
      `Name: ${name}\nPhone: ${phone}\nRequirement: ${requirement}`;

    setIsQuoteOpen(false);
    window.open(`https://wa.me/917668144354?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  };

  return (
    <>
    <section id="home" className="relative isolate min-h-[680px] overflow-hidden text-white sm:min-h-[720px] lg:min-h-[760px]">
      <Image
        src="/images/hero-background-sharp.webp"
        alt="Solar panels installed on a modern home"
        fill
        priority
        unoptimized
        sizes="100vw"
        className="object-cover object-center"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(90deg,rgba(4,28,66,0.88)_0%,rgba(5,42,82,0.70)_42%,rgba(5,42,82,0.12)_100%)]" />
      <div className="relative mx-auto flex min-h-[680px] max-w-7xl items-center px-4 pb-10 pt-24 sm:min-h-[720px] sm:px-6 sm:pt-28 lg:min-h-[760px] lg:px-8">
        <div className="animate-fade-up max-w-[680px] pb-8">
          <div className="flex items-center gap-3 text-sm font-bold text-[#dff5a1]">
            <span className="text-xl" aria-hidden="true">🌿</span> Renewable Energy for a Better Tomorrow
          </div>
          <h1 className="mt-5 text-[clamp(2.5rem,8vw,4.75rem)] font-black leading-[0.98] tracking-[-0.045em] sm:mt-7 sm:text-6xl lg:text-[76px]">
            Harness the Power<br />of the <span className="text-[#bfe63b]">Sun</span>
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-white/85">
            Switch to solar energy and reduce your electricity bills while protecting the environment.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button type="button" onClick={() => setIsQuoteOpen(true)} className="inline-flex min-h-14 items-center justify-center rounded-full bg-[#bfe63b] px-7 py-3 font-bold text-[#12325a] shadow-lg shadow-[#09264d]/20 transition hover:-translate-y-1">
              Get Free Quote <span className="ml-2">→</span>
            </button>
            <a href="https://wa.me/917668144354?text=Hello%20Piezowabe%20Energy%2C%20I%20want%20to%20know%20more%20about%20your%20solar%20solutions." target="_blank" rel="noreferrer" className="inline-flex min-h-14 items-center justify-center rounded-full border border-white/25 bg-white/10 px-7 py-3 font-bold backdrop-blur-md transition hover:bg-[#c8ef45]/20">
              <span className="mr-2 flex h-7 w-7 items-center justify-center rounded-full bg-white/15" aria-hidden="true">▶</span> Chat on WhatsApp
            </a>
          </div>
          <div className="mt-10 grid max-w-[620px] grid-cols-2 overflow-hidden rounded-2xl border border-white/20 bg-[#082f67]/50 shadow-[0_18px_50px_rgba(2,24,58,0.22)] backdrop-blur-xl sm:grid-cols-4">
            {[
              ["100%", "Clean Energy"],
              ["70%", "Lower Bills"],
              ["25+ Years", "Life Span"],
              ["A Greener", "Planet"],
            ].map(([value, label]) => (
              <div key={value} className="border-b border-white/10 px-4 py-5 text-center sm:border-b-0 sm:border-r sm:last:border-r-0">
                <strong className="block text-lg text-[#bfe63b]">{value}</strong>
                <span className="mt-1 block text-xs font-semibold text-white/75">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="absolute bottom-8 right-6 hidden rounded-xl border border-white/15 bg-[#082f67]/75 px-5 py-4 text-white backdrop-blur-md lg:block">
        <p className="font-bold">Reduce Carbon Footprint</p>
        <p className="mt-1 text-xs text-white/70">For a sustainable future</p>
      </div>
    </section>

    {isQuoteOpen && (
      <div
        className="fixed inset-0 z-[90] flex items-center justify-center bg-[#06182f]/75 px-4 backdrop-blur-lg"
        role="dialog"
        aria-modal="true"
        aria-labelledby="hero-quote-title"
        onMouseDown={(event) => {
          if (event.target === event.currentTarget) setIsQuoteOpen(false);
        }}
      >
        <div className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-[2rem] border border-white/20 bg-[#082e64]/95 p-5 text-white shadow-[0_30px_100px_rgba(1,18,45,0.55)] backdrop-blur-2xl sm:p-8">
          <button type="button" onClick={() => setIsQuoteOpen(false)} className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-xl text-white/80 transition hover:border-[#c8ef45] hover:text-[#c8ef45]" aria-label="Close quote form">×</button>
          <p className="text-xs font-extrabold uppercase tracking-[0.24em] text-[#c8ef45]">Free solar consultation</p>
          <h2 id="hero-quote-title" className="mt-3 pr-12 text-3xl font-black tracking-tight">Get your free quote</h2>
          <p className="mt-2 text-sm leading-6 text-white/65">Share your details and continue directly with our solar team on WhatsApp.</p>
          <form onSubmit={submitQuote} className="mt-6 space-y-4">
            <label className="block">
              <span className="mb-2 block text-sm font-bold">Your name</span>
              <input name="name" required maxLength={80} autoComplete="name" placeholder="Enter your name" className="h-12 w-full rounded-xl border border-white/15 bg-white/10 px-4 text-white outline-none placeholder:text-white/40 focus:border-[#c8ef45]" />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-bold">Phone number</span>
              <input name="phone" required type="tel" inputMode="tel" pattern="[0-9+() -]{8,18}" maxLength={18} autoComplete="tel" title="Enter a valid phone number" placeholder="+91 98765 43210" className="h-12 w-full rounded-xl border border-white/15 bg-white/10 px-4 text-white outline-none placeholder:text-white/40 focus:border-[#c8ef45]" />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-bold">Solar requirement</span>
              <textarea name="requirement" required maxLength={1000} rows={3} placeholder="Home, business, EV charging..." className="w-full resize-none rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-white outline-none placeholder:text-white/40 focus:border-[#c8ef45]" />
            </label>
            <button type="submit" className="flex w-full items-center justify-center rounded-full bg-[#ffd43b] px-6 py-3.5 font-black text-[#12325a] shadow-[0_16px_40px_rgba(255,212,59,0.18)] transition hover:-translate-y-0.5 hover:bg-[#ffe169]">
              Continue on WhatsApp <span className="ml-2">↗</span>
            </button>
          </form>
        </div>
      </div>
    )}
    </>
  );
}
