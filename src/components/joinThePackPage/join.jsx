import { useState } from "react";
import "../../assets/style/joing.css";

const benefits = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 3v18h18" />
        <path d="M7 14l4-4 4 4 5-5" />
      </svg>
    ),
    title: "Steady work with clients",
    desc: "who are ready to move",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        <path d="M3 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2" />
      </svg>
    ),
    title: "A network of engineers",
    desc: "who actually collaborate",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <polyline points="9 12 11 14 15 10" />
      </svg>
    ),
    title: "Support that handles",
    desc: "the business side so you can focus on building",
  },
];

function Join() {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    linkedin: "",
    portfolio: "",
    specialty: "",
    experience: "",
    message: "",
  });

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const onSubmit = (e) => { e.preventDefault(); };

  return (
    <div className="jn">
      {/* ── Hero / Intro ── */}
      <section className="jn-hero">
        <div className="jn-hero__glow" />
        <div className="container jn-hero__inner">
          <h1>Join <span className="gradient-text">The Pack</span></h1>
          <p className="jn-hero__sub">We're Building Something Different</p>
          <p className="jn-hero__tagline">
            If you're an AI engineer who's tired of going it alone, we want to talk.
          </p>

          <div className="jn-benefits">
            {benefits.map((b, i) => (
              <div className="jn-benefit" key={i}>
                <div className="jn-benefit__icon">{b.icon}</div>
                <h3>{b.title}</h3>
                <p>{b.desc}</p>
              </div>
            ))}
          </div>

          <p className="jn-note">
            Applications are reviewed personally. We'll be in touch within two business days.
          </p>

          <button
            className="btn btn--primary btn--lg jn-cta"
            onClick={() => {
              setShowForm(true);
              setTimeout(() => document.getElementById("apply")?.scrollIntoView({ behavior: "smooth" }), 50);
            }}
          >
            APPLY TO JOIN THE NETWORK
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </button>
        </div>
      </section>

      {/* ── Why Togo ── */}
      <section className="jn-why">
        <div className="container">
          <div className="jn-why__grid">
            <div className="jn-why__col">
              <span className="tag">What We Offer</span>
              <h2>Real work. <span className="gradient-text">Real impact.</span></h2>
            </div>
            <div className="jn-why__col">
              <ul className="jn-why__list">
                <li>
                  <div className="jn-why__num">01</div>
                  <div>
                    <h4>Vetted, paying clients</h4>
                    <p>Pre-qualified businesses who've committed to implementation — no chasing leads or scope creep.</p>
                  </div>
                </li>
                <li>
                  <div className="jn-why__num">02</div>
                  <div>
                    <h4>A real network</h4>
                    <p>Engineers who share knowledge, review code, and jump in when you're stuck. We collaborate, not compete.</p>
                  </div>
                </li>
                <li>
                  <div className="jn-why__num">03</div>
                  <div>
                    <h4>Operational backing</h4>
                    <p>We handle sales, contracts, invoicing, and project scoping. You build.</p>
                  </div>
                </li>
                <li>
                  <div className="jn-why__num">04</div>
                  <div>
                    <h4>Flexible commitments</h4>
                    <p>Take on projects that fit your schedule. Scale up or down as needed.</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── Application Form ── */}
      {showForm && (
        <section id="apply" className="jn-apply">
          <div className="container">
            <div className="jn-apply__header">
              <span className="tag">Application</span>
              <h2>Tell us about yourself</h2>
              <p>Fill out the form below and we'll review it within two business days.</p>
            </div>

            <form className="jn-form" onSubmit={onSubmit}>
              <div className="jn-form__row">
                <div className="field">
                  <label>First Name</label>
                  <input type="text" name="firstName" required value={form.firstName} onChange={onChange} placeholder="John" />
                </div>
                <div className="field">
                  <label>Last Name</label>
                  <input type="text" name="lastName" required value={form.lastName} onChange={onChange} placeholder="Doe" />
                </div>
              </div>

              <div className="jn-form__row">
                <div className="field">
                  <label>Email</label>
                  <input type="email" name="email" required value={form.email} onChange={onChange} placeholder="you@example.com" />
                </div>
                <div className="field">
                  <label>LinkedIn URL</label>
                  <input type="url" name="linkedin" value={form.linkedin} onChange={onChange} placeholder="linkedin.com/in/you" />
                </div>
              </div>

              <div className="field">
                <label>Portfolio / GitHub</label>
                <input type="url" name="portfolio" value={form.portfolio} onChange={onChange} placeholder="github.com/username" />
              </div>

              <div className="jn-form__row">
                <div className="field">
                  <label>Specialty</label>
                  <select name="specialty" required value={form.specialty} onChange={onChange}>
                    <option value="">Select your specialty</option>
                    <option value="ml">Machine Learning / AI</option>
                    <option value="backend">Backend / Infrastructure</option>
                    <option value="automation">Automation & Integrations</option>
                    <option value="data">Data Engineering</option>
                    <option value="fullstack">Full-Stack AI Applications</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div className="field">
                  <label>Years of Experience</label>
                  <select name="experience" required value={form.experience} onChange={onChange}>
                    <option value="">Select</option>
                    <option value="1-3">1-3 years</option>
                    <option value="3-5">3-5 years</option>
                    <option value="5-10">5-10 years</option>
                    <option value="10+">10+ years</option>
                  </select>
                </div>
              </div>

              <div className="field">
                <label>Tell us about your work</label>
                <textarea
                  name="message"
                  rows="5"
                  required
                  value={form.message}
                  onChange={onChange}
                  placeholder="What kinds of projects have you shipped? What are you best at?"
                />
              </div>

              <button type="submit" className="btn btn--primary btn--lg jn-submit">
                Submit Application
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </button>
            </form>
          </div>
        </section>
      )}
    </div>
  );
}

export default Join;
