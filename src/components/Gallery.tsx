import Image from "next/image";

const campaigns = [
  {
    image: "/images/piezowabe/piezowabe-02.jpg",
    alt: "Home rooftop solar campaign with solar panels and contact information",
  },
  {
    image: "/images/piezowabe/piezowabe-03.jpg",
    alt: "Solar panels with a campaign message about reducing energy bills",
  },
  {
    image: "/images/piezowabe/piezowabe-07.jpg",
    alt: "Solar electric fencing campaign for farm security",
  },
  {
    image: "/images/piezowabe/piezowabe-08.jpg",
    alt: "Solar technician promoting solar panel installation",
  },
  {
    image: "/images/piezowabe/piezowabe-09.jpg",
    alt: "Solar product and seasonal offer campaign artwork",
  },
  {
    image: "/images/piezowabe/piezowabe-11.jpg",
    alt: "Home solar campaign showing rooftop panels and a solar installer",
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
                  className="project-poster"
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
