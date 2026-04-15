import "../../assets/style/resources.css";
import heroImg from "../../assets/image/unsplash-image-s_GW8R4xEto.jpg";
import togoLogo from "../../assets/image/togo.webp";

const resources = [
  {
    title: "Services Overview",
    description:
      "Discover how Togo turns supply chains into profit powerhouses — offering flexible, tech-smart solutions for growth, control, and cost savings. See why top brands trust Togo as their behind-the-scenes execution engine.",
    badge: "Overview",
    pages: "8 pages",
    time: "5 min read",
    accent: "blue",
  },
  {
    title: "Togo Discovery Process",
    description:
      "Before improving efficiency or implementing new technology, we first need to understand how your business truly operates. The Togo Discovery Process is a hands-on approach that examines your systems, workflows, and roles to uncover gaps and opportunities, ending in a clear recommendations and a practical roadmap tailored to your business.",
    badge: "Process",
    pages: "12 pages",
    time: "8 min read",
    accent: "cyan",
  },
  {
    title: "Anatomy of a Proposal",
    description:
      "Explore how Togo structures proposals to modernize operations, embed dedicated teams, and drive measurable efficiency. This resource outlines our discovery-led approach, tiered Good/Better/Best options, transparent pricing, implementation roadmap, and partnership model — so you know exactly what working with Togo looks like before execution begins.",
    badge: "Proposal",
    pages: "10 pages",
    time: "6 min read",
    accent: "purple",
  },
  {
    title: "AI Security Guide",
    description:
      "A practical one-page checklist covering 12 actionable steps to protect your business from AI security threats — from securing API keys and controlling agent permissions to governing employee AI usage and setting up continuous monitoring. No dedicated security team required.",
    badge: "Security",
    pages: "1 page",
    time: "3 min read",
    accent: "gold",
  },
];

function Resources() {
  return (
    <div className="rs">
      {/* ── Hero ── */}
      <section className="rs-hero">
        <div className="rs-hero__bg">
          <img src={heroImg} alt="" />
          <div className="rs-hero__overlay" />
        </div>
        <div className="container rs-hero__content">
          <span className="rs-hero__tag">Knowledge Library</span>
          <h1>Resources</h1>
          <p>
            Guides, frameworks, and insights to help you understand how Togo works and
            whether it's the right fit for your business.
          </p>
        </div>
      </section>

      {/* ── Resources Grid ── */}
      <section className="rs-grid-section">
        <div className="container">
          <div className="rs-grid">
            {resources.map((r, i) => (
              <article className={`rs-card rs-card--${r.accent}`} key={i}>
                <div className="rs-card__visual">
                  <div className="rs-card__doc">
                    <div className="rs-card__doc-inner">
                      <img src={togoLogo} alt="TOGO" className="rs-card__doc-logo" />
                      <h3 className="rs-card__doc-title">{r.title}</h3>
                      <div className="rs-card__doc-line" />
                      <div className="rs-card__doc-line rs-card__doc-line--short" />
                    </div>
                  </div>
                  <div className="rs-card__badge">{r.badge}</div>
                </div>

                <div className="rs-card__body">
                  <div className="rs-card__meta">
                    <span>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /></svg>
                      {r.pages}
                    </span>
                    <span>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
                      {r.time}
                    </span>
                  </div>
                  <h2 className="rs-card__title">{r.title}</h2>
                  <p className="rs-card__desc">{r.description}</p>
                  <button className="rs-card__btn">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" /></svg>
                    Register to Download
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="rs-cta">
        <div className="container">
          <div className="rs-cta__inner">
            <div>
              <h2>Need something more specific?</h2>
              <p>We can tailor resources and insights to your business needs.</p>
            </div>
            <button className="btn btn--primary btn--lg">Get in Touch</button>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Resources;
