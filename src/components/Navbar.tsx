"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const links = [
  ["Home", "#home"],
  ["About Us", "#about"],
  ["Products", "#products"],
  ["Projects", "#projects"],
  ["Technology", "#technology"],
  ["Contact", "#contact"],
];

const mobileLinks = [
  ["About", "#about"],
  ["Products", "#products"],
  ["Projects", "#projects"],
  ["Technology", "#technology"],
  ["Contact", "#contact"],
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <div className="top">
        <div className="wrap">
          <span>✦ Clean energy. Smarter infrastructure. A greener tomorrow.</span>
          <span>
            <a href="mailto:jainsaurabh320@gmail.com">✉ jainsaurabh320@gmail.com</a>
            {"  |  "}
            <a href="tel:+917668144354">☎ +91 76681 44354</a>
          </span>
        </div>
      </div>
      <header className="nav">
        <div className="wrap navin">
          <Link className="logo" href="#home" onClick={() => setIsOpen(false)} aria-label="Piezowabe Energy home">
            <span className="mark">
              <Image src="/image/logo-mark.jpeg" alt="" width={76} height={50} priority />
            </span>
            <span>
              PIEZOWABE
              <small>ENERGY</small>
            </span>
          </Link>
          <nav className="links" aria-label="Main navigation">
            {links.map(([label, href]) => (
              <Link key={href} href={href}>{label}</Link>
            ))}
          </nav>
          <a className="btn quote-button" href="#contact" onClick={() => setIsOpen(false)}>
            Get a Quote ↗
          </a>
          <button
            className="menu"
            type="button"
            onClick={() => setIsOpen((open) => !open)}
            aria-label={isOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
          >
            {isOpen ? "×" : "☰"}
          </button>
        </div>
        <nav id="mobile-navigation" className={`mobilelinks${isOpen ? " show" : ""}`} aria-label="Mobile navigation" hidden={!isOpen}>
          {mobileLinks.map(([label, href]) => (
            <Link key={href} href={href} onClick={() => setIsOpen(false)}>{label}</Link>
          ))}
        </nav>
      </header>
    </>
  );
}
