 "use client";

import Image from "next/image";
import type { CSSProperties, PointerEvent } from "react";

type Product = {
  tag: string;
  title: string;
  text: string;
  image: string;
  alt: string;
  imagePosition?: string;
  imageScale?: number;
  imageInset?: boolean;
  datasheet: string | null;
};

const products: Product[] = [
  {
    tag: "Solar energy",
    title: "Rooftop Solar Systems",
    text: "High-efficiency solar installations for residential and commercial buildings. Reduce grid dependency and electricity costs.",
    image: "/images/service-home.jpg",
    alt: "Rooftop solar panels on a home",
    datasheet: null,
  },
  {
    tag: "Power management",
    title: "Hybrid Inverter Systems",
    text: "Smart inverter systems that optimize energy conversion, storage and distribution for reliable performance.",
    image: "/images/solar-09-product.jpg",
    alt: "Solar energy inverter equipment",
    datasheet: null,
  },
  {
    tag: "Featured technology",
    title: "Piezoelectric Floors",
    text: "Innovative flooring that harvests energy from footsteps in high-footfall areas such as malls, airports and metro stations.",
    image: "/images/solar-farm.png",
    alt: "Aerial view of a solar farm with rows of photovoltaic panels",
    imageScale: 1.12,
    datasheet: null,
  },
  {
    tag: "Intelligent systems",
    title: "Smart Energy Grids",
    text: "Intelligent energy distribution concepts for efficient power management and connected infrastructure.",
    image: "/images/gallery-clean-03.jpg",
    alt: "Clean energy infrastructure concept",
    datasheet: null,
  },
  {
    tag: "Data & insights",
    title: "Energy Monitoring",
    text: "Monitoring and analytics concepts to track energy consumption and generation in real time.",
    image: "/images/solar-12-card.jpg",
    alt: "Solar energy monitoring and system components",
    datasheet: null,
  },
  {
    tag: "Made to fit",
    title: "Custom Solutions",
    text: "Tailored renewable energy systems shaped around your facility, goals and infrastructure needs.",
    image: "/images/service-commercial.jpg",
    alt: "Commercial solar installation application",
    imagePosition: "center top",
    imageInset: true,
    datasheet: null,
  },
];

export default function Services() {
  const moveImageWithCursor = (event: PointerEvent<HTMLDivElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2;
    const y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 2;

    event.currentTarget.style.setProperty("--image-x", `${x * 10}px`);
    event.currentTarget.style.setProperty("--image-y", `${y * 7}px`);
  };

  const resetImagePosition = (event: PointerEvent<HTMLDivElement>) => {
    event.currentTarget.style.setProperty("--image-x", "0px");
    event.currentTarget.style.setProperty("--image-y", "0px");
  };

  return (
    <section className="section" id="products">
      <div className="wrap">
        <div className="section-head">
          <div className="kicker">Our products</div>
          <h2>Cutting-edge renewable energy solutions.</h2>
          <p>Integrated technologies designed to help utility-scale projects, businesses and public infrastructure move towards a cleaner energy future.</p>
        </div>
        <div className="cards">
          {products.map((product) => (
            <article className="card" key={product.title}>
              <div
                className={product.imageInset ? "card-media card-media-inset" : "card-media"}
                onPointerMove={moveImageWithCursor}
                onPointerLeave={resetImagePosition}
                style={{ "--image-scale": product.imageScale ?? 1 } as CSSProperties}
              >
                <Image
                  src={product.image}
                  alt={product.alt}
                  fill
                  sizes="(max-width: 560px) 92vw, (max-width: 850px) 44vw, 30vw"
                  style={{
                    objectPosition: product.imagePosition ?? "center",
                    transformOrigin: product.imagePosition ?? "center",
                  }}
                />
              </div>
              <div className="cardbody">
                <span className="tag">{product.tag}</span>
                <h3>{product.title}</h3>
                <p>{product.text}</p>
                {product.datasheet ? (
                  <a className="datasheet-button" href={product.datasheet} download>
                    Download Datasheet
                  </a>
                ) : (
                  <button
                    className="datasheet-button"
                    type="button"
                    disabled
                    aria-label={`Download Datasheet for ${product.title}`}
                    title={`PDF datasheet for ${product.title} is not available yet`}
                  >
                    Download Datasheet
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
