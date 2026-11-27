import Image from "next/image";

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="wrap hero-grid">
        <div>
          <div className="eyebrow"><i className="dot" /> Next-generation clean energy</div>
          <h1>Powering the Future <span>with Every Step.</span></h1>
          <p>
            Innovative clean energy solutions through solar and piezoelectric technologies. Transform sunlight and footsteps into sustainable power.
          </p>
          <div className="actions">
            <a className="btn light" href="#products">Explore Solutions ↗</a>
            <a className="btn outline" href="#about">Discover Our Story</a>
          </div>
        </div>
        <div className="hero-art">
          <Image
            src="/images/hero-background-sharp.webp"
            alt="Solar panels on a modern home"
            fill
            priority
            sizes="(max-width: 850px) 92vw, 46vw"
          />
          <div className="art-label">
            <b>Solar + Motion</b>
            <small>Two pathways. One sustainable future.</small>
          </div>
        </div>
      </div>
    </section>
  );
}
