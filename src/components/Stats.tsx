const highlights = [
  ["100%", "Clean Energy"],
  ["70%", "Lower Bills"],
  ["25+ Years", "Life Span"],
  ["A Greener", "Planet"],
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
