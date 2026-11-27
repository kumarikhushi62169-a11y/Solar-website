"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Why solar", href: "#benefits" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("#home");
  const activeLinkLock = useRef<{ href: string; until: number } | null>(null);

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

    const message = `Hello Piezowabe Energy, I want a free solar quote.\n\nName: ${name}\nPhone: ${phone}\nRequirement: ${requirement}`;
    setIsQuoteOpen(false);
    window.open(`https://wa.me/917668144354?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  };

  const selectLink = (href: string) => {
    setActiveLink(href);
    setIsOpen(false);
    activeLinkLock.current = { href, until: Date.now() + 900 };

    window.setTimeout(() => {
      if (activeLinkLock.current?.href === href) {
        activeLinkLock.current = null;
      }
    }, 900);
  };

  useEffect(() => {
    const updateActiveLink = () => {
      if (activeLinkLock.current && Date.now() < activeLinkLock.current.until) {
        setActiveLink(activeLinkLock.current.href);
        return;
      }
      activeLinkLock.current = null;

      const marker = window.scrollY + 140;
      let current = "#home";

      navLinks.forEach((link) => {
        const section = document.querySelector(link.href);
        if (section instanceof HTMLElement && section.offsetTop <= marker) {
          current = link.href;
        }
      });

      setActiveLink(current);
    };

    updateActiveLink();
    window.addEventListener("scroll", updateActiveLink, { passive: true });
    window.addEventListener("resize", updateActiveLink);

    return () => {
      window.removeEventListener("scroll", updateActiveLink);
      window.removeEventListener("resize", updateActiveLink);
    };
  }, []);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        setIsQuoteOpen(false);
      }
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  return (
    <>
    <header className="fixed left-0 top-0 z-50 w-full border-b border-white/15 bg-[#082e64]/75 text-white shadow-[0_10px_35px_rgba(2,24,58,0.18)] backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2.5 sm:px-6 sm:py-3 lg:px-8" aria-label="Main navigation">
        <Link href="#home" className="flex items-center gap-3" onClick={() => selectLink("#home")}>
          <Image src="/image/logo-mark.jpeg" alt="Piezowabe Energy logo" width={48} height={48} className="h-10 w-10 rounded-full border border-white/30 bg-white/10 object-cover sm:h-12 sm:w-12" priority />
          <span className="leading-tight">
            <span className="block text-base font-black tracking-wide text-white sm:text-xl">Piezowabe<span className="text-[#bfe63b]"> Energy</span></span>
            <span className="block text-[9px] font-bold tracking-[0.28em] text-white/70">CLEAN ENERGY SOLUTIONS</span>
          </span>
        </Link>

        <ul className="hidden items-center gap-2 lg:flex">
          {navLinks.map((link) => {
            const isActive = activeLink === link.href;
            return (
              <li key={link.name}>
                <Link
                  href={link.href}
                  onClick={() => selectLink(link.href)}
                  aria-current={isActive ? "page" : undefined}
                  className={`block rounded-full px-4 py-2.5 text-sm font-bold transition ${isActive ? "bg-[#c8ef45] text-[#12325a] shadow-[0_8px_24px_rgba(200,239,69,0.18)]" : "text-white/85 hover:bg-white/10 hover:text-[#c8ef45]"}`}
                >
                  {link.name}
                </Link>
              </li>
            );
          })}
        </ul>

        <button type="button" onClick={() => setIsQuoteOpen(true)} className="hidden rounded-full border border-[#bfe63b] px-5 py-2.5 text-sm font-bold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-[#bfe63b] hover:text-[#12325a] lg:inline-flex">Get Free Quote <span className="ml-2">⚡</span></button>

        <button type="button" onClick={() => setIsOpen((open) => !open)} className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/30 text-white transition hover:bg-white/10 lg:hidden" aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={isOpen} aria-controls="mobile-navigation">
          <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
            {isOpen ? <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" /> : <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />}
          </svg>
        </button>
      </nav>

      <div id="mobile-navigation" hidden={!isOpen} className="border-t border-white/10 bg-[#082e64]/95 backdrop-blur-xl lg:hidden">
        <ul className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6">
          {navLinks.map((link) => {
            const isActive = activeLink === link.href;
            return (
              <li key={link.name}>
                <Link
                  href={link.href}
                  onClick={() => selectLink(link.href)}
                  aria-current={isActive ? "page" : undefined}
                  className={`block rounded-xl px-4 py-3 font-bold transition ${isActive ? "bg-[#c8ef45] text-[#12325a]" : "text-white/85 hover:bg-white/10 hover:text-[#c8ef45]"}`}
                >
                  {link.name}
                </Link>
              </li>
            );
          })}
          <li className="pt-2"><button type="button" onClick={() => { setIsOpen(false); setIsQuoteOpen(true); }} className="block w-full rounded-full bg-[#c8ef45] px-5 py-3 text-center font-bold text-[#12325a]">Get Free Quote</button></li>
        </ul>
      </div>
    </header>

    {isQuoteOpen && (
      <div className="fixed inset-0 z-[80] flex items-center justify-center bg-[#06182f]/70 px-4 backdrop-blur-md" role="dialog" aria-modal="true" aria-labelledby="quote-title" onMouseDown={(event) => { if (event.target === event.currentTarget) setIsQuoteOpen(false); }}>
        <div className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-[2rem] border border-white/20 bg-[#082e64]/95 p-5 text-white shadow-[0_30px_100px_rgba(1,18,45,0.50)] backdrop-blur-2xl sm:p-8">
          <button type="button" onClick={() => setIsQuoteOpen(false)} className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-xl text-white/80 transition hover:border-[#c8ef45] hover:text-[#c8ef45]" aria-label="Close quote form">×</button>
          <p className="text-xs font-extrabold uppercase tracking-[0.24em] text-[#c8ef45]">Free solar consultation</p>
          <h2 id="quote-title" className="mt-3 pr-12 text-3xl font-black tracking-tight">Get your free quote</h2>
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
            <button type="submit" className="flex h-13 w-full items-center justify-center rounded-full bg-[#ffd43b] px-6 py-3.5 font-black text-[#12325a] shadow-[0_16px_40px_rgba(255,212,59,0.18)] transition hover:-translate-y-0.5 hover:bg-[#ffe169]">Continue on WhatsApp <span className="ml-2">↗</span></button>
          </form>
        </div>
      </div>
    )}
    </>
  );
}
