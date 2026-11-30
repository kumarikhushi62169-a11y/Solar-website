import Image from "next/image";

const steps = [
  ["01", "Footstep pressure", "A person's weight slightly flexes a floor tile and its embedded piezoelectric elements."],
  ["02", "Electrical charge", "The material converts mechanical strain into a small electrical charge with each step."],
  ["03", "Condition & use", "Power electronics prepare the output for storage or low-power lighting and sensors. Yield depends on foot traffic and system design."],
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
            <h2>How piezoelectric floors turn footsteps into energy.</h2>
            <p className="lead" style={{ color: "#bdcec4" }}>
              Piezoelectric floor tiles capture a small amount of energy when they flex under footsteps. Embedded materials convert that pressure into electrical charge, which can be conditioned and stored for suitable low-power uses.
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
                src="/images/piezoelectric-floor.svg"
                alt="Illustration of modular piezoelectric floor tiles generating energy from footsteps"
                fill
                sizes="(max-width: 850px) 84vw, 40vw"
              />
            </div>
            <div className="energybar"><span>Footstep energy harvesting</span><b>PIEZOELECTRIC FLOOR</b></div>
            <div className="energybar"><span>Modular floor tiles</span><span>Low-power devices</span></div>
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
