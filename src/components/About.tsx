import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden border-b border-white/10 bg-gradient-to-r from-[#4c9f70]/16 via-[#0d5a99]/12 to-[#ffd43b]/12 px-4 py-20 backdrop-blur-xl sm:px-6 lg:px-8 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="animate-fade-up relative">
          <div className="relative aspect-[1.65] overflow-hidden rounded-[2rem] border border-white/20 bg-white/10 shadow-[0_24px_70px_rgba(1,20,48,0.28)] backdrop-blur-md">
            <Image src="/images/solar-01.jpg" alt="Piezowabe Energy solar panel and EV charging services" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover object-center" />
          </div>
        </div>
        <div className="animate-fade-up-delay">
          <p className="text-xs font-extrabold uppercase tracking-[0.24em] text-[#c8ef45]">Built on local expertise</p>
          <h2 className="mt-4 max-w-xl text-4xl font-black leading-[1.08] tracking-[-0.035em] text-white sm:text-5xl">Good solar starts with listening.</h2>
          <p className="mt-6 leading-7 text-white/72">Piezowabe Energy works with homeowners and businesses exploring solar panels and EV charging. We help you understand what is practical for your property, not just what looks good on paper.</p>
          <div className="mt-8 border-l-2 border-[#c8ef45] pl-5">
            <p className="font-bold text-white">From first conversation to final planning</p>
            <p className="mt-2 text-sm leading-6 text-white/65">A personal, straightforward approach based at Hanuman Chauraha, Moti Katra, Agra.</p>
          </div>
          <div className="mt-7 flex flex-wrap gap-2">
            <span className="rounded-full border border-[#c8ef45]/35 bg-[#c8ef45]/12 px-4 py-2 text-xs font-bold text-[#e7ff8c]">Residential solar</span>
            <span className="rounded-full border border-[#ffd43b]/35 bg-[#ffd43b]/10 px-4 py-2 text-xs font-bold text-[#ffe78a]">Commercial solar</span>
            <span className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold text-white/90">EV readiness</span>
          </div>
        </div>
      </div>
    </section>
  );
}
