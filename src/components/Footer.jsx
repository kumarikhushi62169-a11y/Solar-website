import Image from "next/image";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#071a38] text-white">
      <div aria-hidden="true" className="absolute right-0 top-0 h-64 w-64 rounded-full bg-[#c8ef45]/10 blur-3xl" />
      <div aria-hidden="true" className="absolute bottom-0 left-1/3 h-48 w-48 rounded-full bg-blue-400/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 pb-6 pt-14 sm:px-6 sm:pb-8 lg:px-8 lg:pb-8 lg:pt-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.35fr_0.75fr_1fr]">
          <div>
            <a href="#top" className="inline-flex items-center gap-3" aria-label="Piezowabe Energy home">
              <Image src="/image/logo-mark.jpeg" alt="Piezowabe Energy" width={56} height={56} className="h-14 w-14 rounded-full border border-white/20 object-cover" />
              <span>
                <span className="block text-xl font-black">Piezowabe <span className="text-[#c8ef45]">Energy</span></span>
                <span className="mt-1 block text-[10px] font-bold tracking-[0.24em] text-white/55">CLEAN ENERGY SOLUTIONS</span>
              </span>
            </a>
            <p className="mt-5 max-w-sm text-sm leading-7 text-white/65">
              Reliable solar and clean energy solutions for homes, businesses, and a greener tomorrow.
            </p>
            <p className="mt-4 text-sm font-semibold text-white/80">
              Hanuman Chauraha, Moti Katra, Agra
            </p>
          </div>

          <div>
            <p className="text-xs font-black uppercase tracking-[0.22em] text-[#c8ef45]">Quick links</p>
            <nav className="mt-5 flex flex-col gap-3 text-sm" aria-label="Footer navigation">
              <a href="#home" className="w-fit text-white/70 transition hover:translate-x-1 hover:text-[#c8ef45]">Home</a>
              <a href="#about" className="w-fit text-white/70 transition hover:translate-x-1 hover:text-[#c8ef45]">About</a>
              <a href="#services" className="w-fit text-white/70 transition hover:translate-x-1 hover:text-[#c8ef45]">Services</a>
              <a href="#benefits" className="w-fit text-white/70 transition hover:translate-x-1 hover:text-[#c8ef45]">Why Solar</a>
              <a href="#contact" className="w-fit text-white/70 transition hover:translate-x-1 hover:text-[#c8ef45]">Contact</a>
            </nav>
          </div>

          <div>
            <p className="text-xs font-black uppercase tracking-[0.22em] text-[#c8ef45]">Contact information</p>
            <div className="mt-5 space-y-4 text-sm">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-white/45">Call or WhatsApp</p>
                <div className="mt-2 flex flex-col gap-2">
                  <a href="tel:+917668144354" className="w-fit font-bold text-white transition hover:text-[#c8ef45]">+91 76681 44354</a>
                  <a href="tel:+919557872554" className="w-fit font-bold text-white transition hover:text-[#c8ef45]">+91 95578 72554</a>
                </div>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-white/45">Email</p>
                <a href="mailto:jainsaurabh320@gmail.com" className="mt-2 block break-all font-semibold text-white transition hover:text-[#c8ef45]">jainsaurabh320@gmail.com</a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 grid gap-4 border-t border-white/10 pt-5 sm:grid-cols-3 sm:items-center">
          <p className="text-sm text-white/80">© {year} Piezowabe Energy Pvt. Ltd. All rights reserved.</p>
          <p className="text-center text-base font-semibold text-white/70">Developed by <a href="https://affobe.com" target="_blank" rel="noreferrer" className="font-bold text-[#c8ef45] transition hover:text-[#ffd43b]">affobe.com</a></p>
          <a href="#top" className="inline-flex h-10 items-center justify-center gap-2 justify-self-start rounded-full border border-[#c8ef45]/40 bg-[#c8ef45] px-5 text-sm font-black text-[#153128] shadow-[0_12px_28px_rgba(200,239,69,0.12)] transition hover:-translate-y-1 hover:bg-[#ffd43b] sm:justify-self-end" aria-label="Back to top of page">
            Back to top <span aria-hidden="true">↑</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
