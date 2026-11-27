import Image from "next/image";

const steps = [
  ["01", "Pressure application", "A footstep applies mechanical pressure to sensors embedded beneath the floor surface."],
  ["02", "Energy conversion", "Piezoelectric materials convert mechanical strain into electrical charge."],
  ["03", "Power storage & use", "Generated electricity is collected, conditioned and stored or used for suitable low-power applications."],
];

const applications = [
  ["🛍️", "Shopping malls & retail", "Entrances, corridors, escalator landings and food courts."],
  ["✈️", "Airports & transit hubs", "Passenger walkways, terminals and boarding zones."],
  ["🚇", "Railway & metro stations", "Platforms, ticket areas, entry gates and corridors."],
  ["🏢", "Corporate offices", "Lobbies, elevator landings and common areas."],
  ["🎓", "Educational institutions", "Libraries, cafeterias, halls and campus walkways."],
  ["🏥", "Healthcare facilities", "Hospital corridors, waiting zones and receptions."],
];

export default function Technology() {
  return (
    <>
      <section className="section dark" id="technology">
        <div className="wrap tech">
          <div>
            <div className="kicker">Flagship innovation</div>
            <h2>Every step can become a source of energy.</h2>
            <p className="lead" style={{ color: "#bdcec4" }}>
              Piezoelectric floor technology converts mechanical pressure from footsteps into electrical charge through piezoelectric materials.
            </p>
            <div className="steps">
              {steps.map(([number, title, description]) => (
                <div className="step" key={number}>
                  <div className="num">{number}</div>
                  <div>
                    <h4>{title}</h4>
                    <p>{description}</p>
                  </div>
                </div>
              ))}
            </div>
            <a className="btn light" style={{ marginTop: 28 }} href="#contact">Discuss a project ↗</a>
          </div>
          <div className="techvisual">
            <div className="tile">
              <Image
                src="/images/solar-07-clean.jpg"
                alt="Solar panels as an example of clean-energy technology"
                fill
                sizes="(max-width: 850px) 84vw, 40vw"
              />
              <div className="tileicon" aria-hidden="true">⚡</div>
            </div>
            <div className="energybar"><span>Footstep energy harvesting</span><b>SMART FLOOR SYSTEM</b></div>
            <div className="energybar"><span>Modular installation</span><span>IoT-ready concept</span></div>
          </div>
        </div>
      </section>
      <section className="section dark applications-section">
        <div className="wrap">
          <div className="section-head">
            <div className="kicker">Where it works</div>
            <h2>Designed for high-footfall environments.</h2>
          </div>
          <div className="applications">
            {applications.map(([icon, title, description]) => (
              <article className="app" key={title}>
                <i aria-hidden="true">{icon}</i>
                <h4>{title}</h4>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
