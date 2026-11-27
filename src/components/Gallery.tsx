import Image from "next/image";

const gallery = [
  { image: "/images/solar-07-clean.jpg", alt: "Solar-powered farm security concept", title: "Energy beyond the home" },
  { image: "/images/solar-04.jpg", alt: "Rooftop solar panels at sunset", title: "Solar for your home" },
  { image: "/images/solar-11.jpg", alt: "Residential rooftop solar installation", title: "A roof ready for solar" },
  { image: "/images/solar-09-product.jpg", alt: "Solar panel and inverter equipment", title: "Panels and inverter options" },
];

export default function Gallery() {
  return (
    <section className="border-b border-white/10 bg-gradient-to-br from-[#0d5a99]/14 via-[#ffd43b]/08 to-[#c8ef45]/12 px-4 py-20 backdrop-blur-xl sm:px-6 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="inline-flex rounded-full border border-[#ffd43b]/35 bg-[#ffd43b]/10 px-4 py-2 text-xs font-extrabold uppercase tracking-[0.24em] text-[#ffe169]">Solar in action</p>
            <h2 className="mt-4 text-4xl font-black tracking-[-0.035em] text-white sm:text-5xl">Ideas for a smarter space.</h2>
          </div>
          <p className="max-w-md leading-6 text-white/65">Every property is different. Browse a few solar possibilities, then ask us what could work for yours.</p>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {gallery.map((item, index) => (
            <figure key={item.image} className="animate-card-rise group relative aspect-[1.15] overflow-hidden rounded-3xl border border-white/15 bg-[#092f5d] shadow-[0_18px_50px_rgba(1,20,48,0.25)] backdrop-blur-md" style={{ animationDelay: `${index * 100}ms` }}>
              <Image src={item.image} alt={item.alt} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover object-center" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#102b20]/90 via-transparent to-transparent" />
              <figcaption className="absolute bottom-0 left-0 right-0 p-5">
                <p className="text-lg font-bold text-white">{item.title}</p>
                <a
                  href={`https://wa.me/917668144354?text=${encodeURIComponent(`Hello Piezowabe Energy, I am interested in ${item.title}. Please contact me.`)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-flex min-h-10 items-center justify-center rounded-full bg-[#ffd43b] px-4 py-2 text-xs font-black text-[#12325a] transition hover:bg-[#ffe169]"
                >
                  Contact Us <span className="ml-2">↗</span>
                </a>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
