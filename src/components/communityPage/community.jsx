import "../../assets/style/community.css";
import cityYearLogo from "../../assets/image/image002.jpg";
import bdifLogo from "../../assets/image/image001+(1).jpg";
import sctcLogo from "../../assets/image/image003.jpg";
import saltStrongLogo from "../../assets/image/salt-strong-alliance-web-logo.png";
import galaImg from "../../assets/image/CY-Gala-2024-209.jpg";
import kelceImg from "../../assets/image/togo_kelce.jpg";
import networkImg from "../../assets/image/image004.png";
import saltStrongImg from "../../assets/image/saltstrong.jpg";

const partners = [
  {
    name: "City Year Philadelphia",
    logo: cityYearLogo,
    desc: "At City Year Philadelphia (CYP), we believe all students can succeed and that developing the skills and mindsets of children and young adults contributes to strong vibrant communities — outcomes that benefit all of us. CYP is proud to be a part of this mission, with diverse teams of AmeriCorps members serving as Student Success Coaches in schools throughout the city.",
    link: "#",
  },
  {
    name: "Brian Dawkins Impact Foundation",
    logo: bdifLogo,
    desc: "The Brian Dawkins Impact Foundation was created with a vision of being a transformative movement to trigger a spark in young people — young people who have the desire to make positive decisions in life and just need the tools to make it happen. A trigger that will have a positive ripple effects on families and ultimately on entire communities.",
    link: "#",
  },
  {
    name: "South Camden Theatre Company",
    logo: sctcLogo,
    desc: "As Camden's first professional theater, SCTC enhances the community by creating quality theatrical productions while anchoring The Waterfront South Arts District. SCTC strives to promote South Camden's rebirth as a destination by providing a performance platform showcasing talent and those from the surrounding region.",
    link: "#",
  },
  {
    name: "Salt Strong Alliance",
    logo: saltStrongLogo,
    desc: "Salt Strong Alliance is focused on community, conservation, and education. Through fishing-based programs and environmental stewardship, they connect people with the outdoors while promoting sustainable practices along Florida's coast.",
    link: "#",
  },
];

const photos = [
  { src: galaImg, alt: "City Year Gala 2024" },
  { src: kelceImg, alt: "Togo team with Jason Kelce" },
  { src: networkImg, alt: "Togo networking event" },
  { src: saltStrongImg, alt: "Salt Strong community event" },
];

function Community() {
  return (
    <div className="cm">
      {/* ── Hero ── */}
      <section className="cm-hero">
        <div className="container">
          <h1>Our Community</h1>
          <p>
            Supporting our business partners and providing access to knowledge and
            resources are major aspects of <strong>The Togo Difference</strong>. Join the
            conversation on our LinkedIn page.
          </p>
          <a
            href="https://www.linkedin.com/company/togo-resource-group"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--primary btn--lg cm-hero__btn"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
            LINKEDIN
          </a>
        </div>
      </section>

      {/* ── Community Partners ── */}
      <section className="cm-partners">
        <div className="container">
          <div className="cm-partners__header">
            <h2>Community <span className="gradient-text">Partners</span></h2>
            <p>
              At Togo we believe it's not enough to simply be part of the community; we
              need to actively engage in it and give back to it.
            </p>
          </div>
          <div className="cm-partners__grid">
            {partners.map((p, i) => (
              <div className="cm-partner" key={i}>
                <div className="cm-partner__logo">
                  <img src={p.logo} alt={p.name} />
                </div>
                <h3>{p.name}</h3>
                <p>{p.desc}</p>
                <a href={p.link} className="cm-partner__link">
                  Learn More
                  <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 10h10M11 6l4 4-4 4" /></svg>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Photo Gallery ── */}
      <section className="cm-gallery">
        <div className="container">
          <h2>In the <span className="gradient-text">Community</span></h2>
          <div className="cm-gallery__grid">
            {photos.map((p, i) => (
              <div className="cm-gallery__item" key={i}>
                <img src={p.src} alt={p.alt} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Community;
