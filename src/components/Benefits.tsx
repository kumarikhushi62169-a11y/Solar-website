const focusAreas = [
  ["14–16%", "Renewable energy market CAGR"],
  ["20–22%", "Solar rooftop segment growth"],
  ["100+", "Smart cities"],
  ["$75B", "Green-tech market opportunity"],
];

export default function Benefits() {
  return (
    <section className="section white">
      <div className="wrap">
        <div className="section-head">
          <div className="kicker">Market opportunity</div>
          <h2>Clean energy is shaping the next generation of infrastructure.</h2>
          <p>Market indicators presented in the source website content.</p>
        </div>
        <div className="market">
          {focusAreas.map(([title, description]) => (
            <div className="box" key={title}>
              <b>{title}</b>
              <span>{description}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
