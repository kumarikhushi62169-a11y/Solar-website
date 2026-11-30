import Image from "next/image";

const campaigns = [
  {
    image: "/images/about-premium-rooftop-solar.png",
    alt: "Modern home with rooftop solar panels",
    sector: "Utility-Scale Solar",
    position: "center",
    baseZoom: true,
  },
  {
    image: "/images/hero-background-sharp.webp",
    alt: "Rooftop solar panels on a home surrounded by greenery",
    sector: "Smart City Walkways",
    position: "center",
    baseZoom: false,
  },
  {
    image: "/images/piezowabe/piezowabe-07.jpg",
    alt: "Solar electric fencing campaign for farm security",
    sector: "Solar Electric Fencing",
    position: "50% 50%",
    baseZoom: false,
  },
  {
    image: "/images/piezowabe/piezowabe-08.jpg",
    alt: "Solar technician promoting solar panel installation",
    sector: "Rooftop Solar",
    position: "50% 50%",
    baseZoom: false,
  },
  {
    image: "/images/piezowabe/piezowabe-09.jpg",
    alt: "Solar product and seasonal offer campaign artwork",
    sector: "Commercial Solar",
    position: "50% 50%",
    baseZoom: false,
  },
  {
    image: "/images/piezowabe/piezowabe-11.jpg",
    alt: "Home solar campaign showing rooftop panels and a solar installer",
    sector: "Metro & Airport Infrastructure",
    position: "50% 50%",
    baseZoom: false,
  },
];

export default function Gallery() {
  return (
    <section className="section white" id="projects">
      <div className="wrap">
        <div className="section-head">
          <div className="kicker">Our projects</div>
          <h2>Building a cleaner future, one project at a time.</h2>
          <p>Project examples and installation stories featured in the website content.</p>
        </div>
        <div className="projects">
          {campaigns.map((campaign) => (
            <article className="project" key={campaign.image}>
              <div className="project-image">
                <Image
                  src={campaign.image}
                  alt={campaign.alt}
                  fill
                  sizes="(max-width: 560px) 92vw, (max-width: 850px) 44vw, 30vw"
                  className={
                    campaign.baseZoom
                      ? "project-poster project-poster-base-zoom"
                      : "project-poster"
                  }
                  style={{
                    objectPosition: campaign.position ?? "50% 50%",
                  }}
                />
              </div>
              <div className="project-sector">{campaign.sector}</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
