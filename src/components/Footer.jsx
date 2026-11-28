import Image from "next/image";

const quickLinks = [
  ["About Us", "#about"],
  ["Products", "#products"],
  ["Projects", "#projects"],
  ["Technology", "#technology"],
  ["Contact", "#contact"],
];

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="footgrid">
          <div>
            <a className="logo" href="#home" aria-label="Piezowabe Energy home">
              <span className="mark"><Image src="/image/logo-mark.jpeg" alt="" width={76} height={50} /></span>
              <span>PIEZOWABE<small style={{ color: "#a9beb2" }}>ENERGY</small></span>
            </a>
            <p>Innovative clean energy solutions through solar and piezoelectric technologies. Powering the future with every step.</p>
          </div>
          <div>
            <h4>Quick Links</h4>
            {quickLinks.map(([label, href]) => <a href={href} key={href}>{label}</a>)}
          </div>
          <div>
            <h4>Our Solutions</h4>
            <a href="#products">Rooftop Solar</a>
            <a href="#products">Hybrid Inverters</a>
            <a href="#technology">Piezoelectric Floors</a>
            <a href="#products">Smart Energy Grids</a>
          </div>
          <div>
            <h4>Get in touch</h4>
            <a href="mailto:jainsaurabh320@gmail.com">jainsaurabh320@gmail.com</a>
            <a href="tel:+917668144354">+91 76681 44354</a>
            <a href="tel:+919557872554">+91 95578 72554</a>
          </div>
        </div>
        <div className="copyright">
          <span>© 2026 Piezowabe Energy Pvt. Ltd. All rights reserved.</span>
          <a
            className="developer-credit"
            href="https://wa.me/918859868597"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Contact Affobe on WhatsApp"
          >
            Develop by affobe.com
          </a>
          <span>Turning Every Step into Sustainable Power.</span>
        </div>
      </div>
    </footer>
  );
}
