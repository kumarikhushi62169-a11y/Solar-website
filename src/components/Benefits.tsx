import Image from "next/image";

const benefits = [
  { title: "Make use of your rooftop", text: "Turn suitable roof space into a place to generate electricity from sunlight.", color: "bg-[#c8ef45] text-[#183050]" },
  { title: "Plan around your usage", text: "Discuss your electricity use and site conditions before choosing a system.", color: "bg-[#ffd43b] text-[#183050]" },
  { title: "Understand the numbers", text: "Review expected costs and savings for your property with a site-specific estimate.", color: "bg-[#65b9ff] text-[#183050]" },
];

export default function Benefits() {
  return (
    <section id="benefits" className="border-b border-white/10 bg-gradient-to-r from-[#c8ef45]/14 via-[#0d5a99]/08 to-[#ffd43b]/14 px-4 py-20 backdrop-blur-xl sm:px-6 lg:px-8 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_0.9fr] lg:items-center lg:gap-16">
        <div className="animate-fade-up">
          <p className="inline-flex rounded-full border border-[#c8ef45]/35 bg-[#c8ef45]/10 px-4 py-2 text-xs font-extrabold uppercase tracking-[0.24em] text-[#dffb78]">Why solar</p>
          <h2 className="mt-4 text-4xl font-black leading-[1.08] tracking-[-0.035em] text-white sm:text-5xl">Solar should make sense for your site.</h2>
          <p className="mt-5 max-w-xl leading-7 text-white/70">The right setup depends on your roof, electricity use, and local requirements. Start with the questions that matter.</p>
          <div className="mt-8 space-y-5">
            {benefits.map((benefit, index) => (
              <div key={benefit.title} className="flex gap-4 rounded-2xl border border-white/15 bg-white/[0.09] p-4 shadow-sm backdrop-blur-md transition hover:-translate-y-0.5 hover:border-[#c8ef45]/35 hover:bg-white/[0.13]">
                <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-bold shadow-sm ${benefit.color}`}>0{index + 1}</span>
                <div><h3 className="font-bold text-white">{benefit.title}</h3><p className="mt-1 text-sm leading-6 text-white/65">{benefit.text}</p></div>
              </div>
            ))}
          </div>
        </div>
        <div className="animate-fade-up-delay relative mx-auto w-full max-w-xl rounded-[2rem] bg-gradient-to-br from-[#4e96ff]/55 via-[#c8ef45]/35 to-[#ffd43b]/40 p-1 shadow-[0_24px_70px_rgba(2,18,48,0.25)]">
          <div className="grid grid-cols-[1fr_0.72fr] items-center gap-3 overflow-hidden rounded-[1.8rem] border border-white/15 bg-white/[0.10] p-3 backdrop-blur-md sm:gap-5 sm:p-5">
            <div className="relative aspect-[0.72] overflow-hidden rounded-2xl bg-stone-100 shadow-md">
              <Image src="/images/solar-05.jpg" alt="Illustrated overview of solar energy benefits" fill sizes="(max-width: 1024px) 60vw, 35vw" className="object-contain object-center" />
            </div>
            <div className="relative aspect-[0.72] overflow-hidden rounded-2xl bg-stone-100 shadow-md">
              <Image src="/images/solar-06.jpg" alt="Solar energy benefits infographic" fill sizes="(max-width: 1024px) 45vw, 25vw" className="object-contain object-center" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
