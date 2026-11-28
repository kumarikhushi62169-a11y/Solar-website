const highlights = [
  ["162.5 MW", "Pipeline"],
  ["Tier-1", "Partners"],
  ["Export", "Ready"],
];

export default function Stats() {
  return (
    <div className="stats" aria-label="Piezowabe Energy benefits">
      <div className="wrap statgrid">
        {highlights.map(([name, description]) => (
          <div className="stat" key={name}>
            <b>{name}</b>
            <span>{description}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
