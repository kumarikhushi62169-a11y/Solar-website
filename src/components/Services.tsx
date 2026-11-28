import Image from "next/image";

const products = [
  {
    tag: "Solar energy",
    title: "Rooftop Solar Systems",
    text: "High-efficiency solar installations for residential and commercial buildings. Reduce grid dependency and electricity costs.",
    image: "/images/service-home.jpg",
    alt: "Rooftop solar panels on a home",
    href: "#contact",
    action: "Explore solution →",
  },
  {
    tag: "Power management",
    title: "Hybrid Inverter Systems",
    text: "Smart inverter systems that optimize energy conversion, storage and distribution for reliable performance.",
    image: "/images/solar-09-product.jpg",
    alt: "Solar energy inverter equipment",
    href: "#contact",
    action: "Explore solution →",
  },
  {
    tag: "Featured technology",
    title: "Piezoelectric Floors",
    text: "Innovative flooring that harvests energy from footsteps in high-footfall areas such as malls, airports and metro stations.",
    image: "/images/solar-farm.png",
    alt: "Aerial view of a solar farm with rows of photovoltaic panels",
    imageScale: 1.12,
    href: "#technology",
    action: "Learn more →",
  },
  {
    tag: "Intelligent systems",
    title: "Smart Energy Grids",
    text: "Intelligent energy distribution concepts for efficient power management and connected infrastructure.",
    image: "/images/gallery-clean-03.jpg",
    alt: "Clean energy infrastructure concept",
    href: "#contact",
    action: "Explore solution →",
  },
  {
    tag: "Data & insights",
    title: "Energy Monitoring",
    text: "Monitoring and analytics concepts to track energy consumption and generation in real time.",
    image: "/images/solar-12-card.jpg",
    alt: "Solar energy monitoring and system components",
    href: "#contact",
    action: "Explore solution →",
  },
  {
    tag: "Made to fit",
    title: "Custom Solutions",
    text: "Tailored renewable energy systems shaped around your facility, goals and infrastructure needs.",
    image: "/images/service-commercial.jpg",
    alt: "Commercial solar installation application",
    imagePosition: "center top",
    imageScale: 1.08,
    href: "#contact",
    action: "Talk to our team →",
  },
];

export default function Services() {
  return (
    <section className="section" id="products">
      <div className="wrap">
        <div className="section-head">
          <div className="kicker">Our products</div>
          <h2>Cutting-edge renewable energy solutions.</h2>
          <p>Integrated technologies designed to help homes, businesses and public infrastructure move towards a cleaner energy future.</p>
        </div>
        <div className="cards">
          {products.map((product) => (
            <article className="card" key={product.title}>
              <div className="card-media">
                <Image
                  src={product.image}
                  alt={product.alt}
                  fill
                  sizes="(max-width: 560px) 92vw, (max-width: 850px) 44vw, 30vw"
                  style={{
                    objectPosition: product.imagePosition ?? "center",
                    transform: product.imageScale ? `scale(${product.imageScale})` : undefined,
                    transformOrigin: product.imagePosition ?? "center",
                  }}
                />
              </div>
              <div className="cardbody">
                <span className="tag">{product.tag}</span>
                <h3>{product.title}</h3>
                <p>{product.text}</p>
                <a className="arrow" href={product.href}>{product.action}</a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
