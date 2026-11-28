import Image from "next/image";

export default function About() {
  return (
    <section className="section about-section" id="about">
      <div className="wrap about-grid">
        <div className="about-media">
          <div className="about-photo">
            <Image
              src="/images/about-premium-rooftop-solar.png"
              alt="Modern home with rooftop solar panels under a clear blue sky"
              fill
              sizes="(max-width: 850px) 92vw, 46vw"
            />
          </div>
        </div>
        <div className="about-copy">
          <div className="kicker">Built on local expertise</div>
          <h2>Good solar starts with listening.</h2>
          <p className="lead">
            Piezowabe Energy is an India-based B2B procurement and supply partner. We source Tier-1 solar modules, inverters, and BESS for utility-scale international projects, managing end-to-end export documentation and logistics.
          </p>
          <div className="about-note">
            <b>From first conversation to final planning</b>
            <span>
              A personal, straightforward approach based at Hanuman Chauraha,
              Moti Katra, Agra.
            </span>
          </div>
          <div className="about-tags" aria-label="Our services">
            <span>Residential solar</span>
            <span>Commercial solar</span>
            <span>EV readiness</span>
          </div>
        </div>
      </div>
    </section>
  );
}
