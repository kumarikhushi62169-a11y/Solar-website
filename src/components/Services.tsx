import Image from "next/image";

const services = [
  { title: "Home rooftop solar", text: "Explore a rooftop setup suited to your home, available space, and electricity needs.", image: "/images/hero-background.jpg", alt: "Home rooftop solar panels" },
  { title: "Commercial solar", text: "Plan a solar installation for your business with your building and usage in mind.", image: "/images/solar-03.jpg", alt: "Solar panels for a commercial property" },
  { title: "EV charging setup", text: "Ask about EV charging options alongside your solar panel requirements.", image: "/images/solar-08.jpg", alt: "Solar panel installation work" },
  { title: "Solar technician training", text: "Interested in solar skills? Ask the team about technician training opportunities.", image: "/images/solar-technician-training.png", alt: "Solar technician inspecting a solar panel" },
];

const whatsappLink = (service: string) =>
  `https://wa.me/917668144354?text=${encodeURIComponent(`Hello Piezowabe Energy, I am interested in ${service}. Please contact me with more details.`)}`;

export default function Services() {
  return (
    <section id="services" className="border-y border-white/10 bg-gradient-to-br from-[#0d5a99]/18 via-[#c8ef45]/12 to-[#ffd43b]/12 px-4 py-20 text-white backdrop-blur-xl sm:px-6 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="animate-fade-up mx-auto max-w-2xl text-center">
          <p className="inline-flex rounded-full border border-[#ffd43b]/35 bg-[#ffd43b]/10 px-4 py-2 text-xs font-extrabold uppercase tracking-[0.24em] text-[#ffe169]">What we offer</p>
          <h2 className="mt-4 text-4xl font-black leading-tight tracking-[-0.035em] sm:text-5xl">Energy solutions, made practical.</h2>
          <p className="mx-auto mt-5 max-w-xl leading-7 text-white/65">Choose a starting point. We will help you understand the right next step.</p>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <article key={service.title} className="animate-card-rise group flex min-h-[400px] flex-col overflow-hidden rounded-[1.5rem] border border-white/12 bg-white/[0.07] backdrop-blur-md transition duration-300 hover:-translate-y-2 hover:border-[#c8ef45]/35 hover:bg-white/[0.11] sm:min-h-[430px]" style={{ animationDelay: `${index * 90}ms` }}>
              <div className="relative aspect-[4/3] overflow-hidden bg-[#092f5d]">
                <Image
                  src={service.image}
                  alt={service.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover object-center"
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-lg font-bold text-white">{service.title}</h3>
                <p className="mt-2 text-sm leading-6 text-white/60">{service.text}</p>
                <a
                  href={whatsappLink(service.title)}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-auto inline-flex min-h-11 w-full items-center justify-center rounded-full bg-[#ffd43b] px-4 py-2.5 text-sm font-black text-[#12325a] shadow-[0_12px_30px_rgba(255,212,59,0.16)] transition hover:-translate-y-0.5 hover:bg-[#ffe169]"
                >
                  Contact Us <span className="ml-2">↗</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
