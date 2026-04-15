import { useState, useEffect } from "react";
import "../../assets/style/homePage.css";
import togoLogo from "../../assets/image/togo.webp";
import wonderLogo from "../../assets/image/wonder_grn_logo.webp";
import chadwellLogo from "../../assets/image/chadwell.webp";
import weatherpodLogo from "../../assets/image/weatherpod_logo.webp";
import fruitistLogo from "../../assets/image/fruitist.webp";
import gardenFreshLogo from "../../assets/image/garden-fresh-foods.webp";
import smallholdLogo from "../../assets/image/Smallhold.webp";
import siloLogo from "../../assets/image/silo-logo.webp";
import TOGOPicture from "../../assets/image/Gemini_Generated_Image_ungmd9ungmd9ungm (1).png";

const clientLogos = [
  { name: "Wonder", src: wonderLogo },
  { name: "Chadwell", src: chadwellLogo },
  { name: "WeatherPod", src: weatherpodLogo },
  { name: "Fruitist", src: fruitistLogo },
  { name: "Garden Fresh Foods", src: gardenFreshLogo },
  { name: "Smallhold", src: smallholdLogo },
  { name: "SiLo", src: siloLogo },
];

const industries = [
  "Logistics",
  "Distribution",
  "Manufacturing",
  "Retail",
  "Food & Beverage",
  "Automotive",
  "CPG",
  "Electronics",
  "Pharmaceuticals",
];

function HomePage() {
  const [form, setForm] = useState({ firstName: "", lastName: "", email: "", phone: "", message: "" });

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("in-view"); }),
      { threshold: 0.1, rootMargin: "0px 0px -60px 0px" }
    );
    document.querySelectorAll("[data-animate]").forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const go = (id) => { document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); };
  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const onSubmit = (e) => e.preventDefault();

  return (
    <div className="hp">
      {/* ─── HERO ─── */}
      <section id="hero" className="hero">
        <div className="hero__glow hero__glow--1" />
        <div className="hero__glow hero__glow--2" />
        <div className="hero__grid-pattern" />
        <div className="hero__content" data-animate="fade-up">
          <div className="hero__badge">100+ Professionals &middot; Available in 48h</div>
          <h1 className="hero__title">
            Grow Profits.<br />
            <span className="gradient-text">Scale Smarter.</span>
          </h1>
          <p className="hero__sub">
            You hold the reins, we pull the sled. A dedicated network of handpicked
            AI engineers and operations specialists for automation and implementation work.
          </p>
          <div className="hero__actions">
            <button className="btn btn--primary" onClick={() => go("contact")}>Start a Project</button>
            <button className="btn btn--ghost" onClick={() => go("pillars")}>See How It Works</button>
          </div>
        </div>
        <div className="hero__visual" data-animate="fade-up" style={{ transitionDelay: ".15s" }}>
          <div className="hero__orb" />
          <img src={TOGOPicture} alt="Togo" className="hero__mascot" />
        </div>
      </section>

      {/* ─── MARQUEE (industries) ─── */}
      <div className="marquee">
        <div className="marquee__track">
          {[...Array(3)].map((_, i) => (
            <div className="marquee__set" key={i}>
              {industries.map((t, j) => (
                <span className="marquee__chip" key={j}>{t}</span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ─── SOLUTIONS ─── */}
      <section id="solutions" className="solutions">
        <div className="container">
          <div className="solutions__inner" data-animate="fade-up">
            <span className="tag">Custom Solutions</span>
            <h2 className="solutions__heading">
              Tell us what you need.<br />
              <span className="gradient-text">We'll build it.</span>
            </h2>
            <p className="solutions__desc">
              Walk us through your vision, requirements, and constraints. We design and
              deliver solutions built for how your business actually operates — billed monthly,
              no long-term contracts.
            </p>
            <button className="btn btn--primary" onClick={() => go("contact")}>Create Your Custom Solution</button>
          </div>
        </div>
      </section>

      {/* ─── PILLARS ─── */}
      <section id="pillars" className="pillars">
        <div className="container">
          <div className="pillars__header" data-animate="fade-up">
            <span className="tag">Why Togo</span>
            <h2>Three Pillars of <span className="gradient-text">Smarter Execution</span></h2>
          </div>
          <div className="pillars__bento">
            {[
              {
                title: "Dedicated Staffing",
                desc: "Skilled, ready-to-go talent. We hire, train, and manage teams so you get 24/7 coverage without the management burden.",
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>
                ),
                wide: true,
              },
              {
                title: "Domestic Leadership",
                desc: "100+ years combined experience. Industry specialists who understand your challenges and design strategic programs.",
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
                ),
              },
              {
                title: "AI & Automation",
                desc: "A dedicated network of handpicked AI engineers who build, deploy, and manage automation solutions inside your operation. People and technology working together.",
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="4" width="16" height="16" rx="2" /><path d="M9 9h6v6H9z" /><path d="M9 1v3M15 1v3M9 20v3M15 20v3M1 9h3M1 15h3M20 9h3M20 15h3" /></svg>
                ),
              },
            ].map((p, i) => (
              <div className={`pillars__card ${p.wide ? "pillars__card--wide" : ""}`} key={i} data-animate="fade-up" style={{ transitionDelay: `${i * 0.1}s` }}>
                <div className="pillars__icon">{p.icon}</div>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CHALLENGE ─── */}
      <section id="challenge" className="challenge">
        <div className="container">
          <div className="challenge__header" data-animate="fade-up">
            <span className="tag">The Problem</span>
            <h2>The Challenge <span className="gradient-text">We Help Solve</span></h2>
            <p className="challenge__subtitle">Most businesses try the usual routes and hit the same walls.</p>
          </div>
          <div className="challenge__grid">
            {[
              { num: "01", label: "Hire More People", text: "Expensive, slow, risky — then you have to develop and retain them." },
              { num: "02", label: "Offshore Outsourcing", text: "Managing understaffed teams overseas often takes more time than it saves." },
              { num: "03", label: "Buy Software", text: "Someone has to implement it, learn it, manage it, staff it, and pay for it." },
              { num: "04", label: "Do Nothing", text: "And hope competitors don't pull ahead." },
              { num: "05", label: "Find an AI Engineer", text: "The market is flooded with freelancers. No way to know who's any good." },
            ].map((item, i) => (
              <div className="challenge__card" key={i} data-animate="fade-up" style={{ transitionDelay: `${i * 0.07}s` }}>
                <span className="challenge__num">{item.num}</span>
                <h4>{item.label}</h4>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
          <div className="challenge__answer" data-animate="fade-up">
            <p><strong className="gradient-text">TOGO</strong> gets you there — the fastest, most cost-effective way.</p>
          </div>
        </div>
      </section>

      {/* ─── STORY ─── */}
      <section id="story" className="story">
        <div className="container">
          <div className="story__layout">
            <div className="story__text" data-animate="fade-up">
              <span className="tag">Our Story</span>
              <h2>The Togo Story</h2>
              <p>
                In <strong>1925</strong>, a deadly diphtheria outbreak threatened Nome, Alaska.
                With the port frozen, the only way to deliver lifesaving antitoxin was a
                <strong> 674-mile</strong> sled dog relay through temperatures as low as
                <strong> 62 below zero</strong>.
              </p>
              <p>
                While Balto famously ran the final 55 miles, it was Togo who covered over
                270 miles of the most dangerous terrain — the unsung hero who made the relay a success.
              </p>
            </div>
            <div className="story__highlight" data-animate="fade-up" style={{ transitionDelay: ".12s" }}>
              <blockquote>
                That's who we aim to be: the partner who does the lion's share of the work,
                navigates the toughest stretches, and makes sure the mission succeeds —
                while you call the shots.
              </blockquote>
              <div className="story__stat">
                <span className="story__stat-num">100+</span>
                <span className="story__stat-label">Years Combined Leadership Experience</span>
              </div>
            </div>
          </div>
          <div className="story__industries" data-animate="fade-up">
            <h3>Industry Experience Across</h3>
            <div className="story__chips">
              {["Food & Beverage", "Automotive", "Retail", "CPG", "Distribution", "Electronics", "Manufacturing", "Pharmaceuticals", "Logistics"].map((ind) => (
                <span className="chip" key={ind}>{ind}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── TRUSTED BY ─── */}
      <section className="trusted">
        <div className="container">
          <h2 className="trusted__heading" data-animate="fade-up">
            Trusted by <span className="gradient-text">Growth-Focused Teams</span>
          </h2>
        </div>
        <div className="trusted__marquee">
          <div className="trusted__track">
            {[...Array(3)].map((_, i) => (
              <div className="trusted__set" key={i}>
                {clientLogos.map((logo, j) => (
                  <div className="trusted__logo" key={j}>
                    <img src={logo.src} alt={logo.name} />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="cta">
        <div className="cta__glow" />
        <div className="container cta__inner">
          <div className="cta__text" data-animate="fade-up">
            <h2>We take care of the work that takes you away from your work.</h2>
            <p>Programs start as low as $1,000/month. No long-term contracts.</p>
            <button className="btn btn--primary btn--lg" onClick={() => go("contact")}>Get Started Today</button>
          </div>
          <div className="cta__mascot" data-animate="fade-up" style={{ transitionDelay: ".1s" }}>
            <img src={togoLogo} alt="Togo" />
          </div>
        </div>
      </section>

      {/* ─── CONTACT ─── */}
      <section id="contact" className="contact">
        <div className="container">
          <div className="contact__header" data-animate="fade-up">
            <span className="tag">Get in Touch</span>
            <h2>Let's Build Something <span className="gradient-text">Together</span></h2>
            <p>Tell us about your project and we'll get back to you within 24 hours.</p>
          </div>
          <form className="contact__form" data-animate="fade-up" onSubmit={onSubmit}>
            <div className="contact__form-row">
              <div className="field">
                <label>First Name</label>
                <input type="text" name="firstName" required value={form.firstName} onChange={onChange} placeholder="John" />
              </div>
              <div className="field">
                <label>Last Name</label>
                <input type="text" name="lastName" required value={form.lastName} onChange={onChange} placeholder="Doe" />
              </div>
            </div>
            <div className="contact__form-row">
              <div className="field">
                <label>Email</label>
                <input type="email" name="email" required value={form.email} onChange={onChange} placeholder="john@company.com" />
              </div>
              <div className="field">
                <label>Phone</label>
                <input type="tel" name="phone" required value={form.phone} onChange={onChange} placeholder="(555) 000-0000" />
              </div>
            </div>
            <div className="field">
              <label>Message</label>
              <textarea name="message" rows="5" required value={form.message} onChange={onChange} placeholder="Tell us about your project..." />
            </div>
            <button type="submit" className="btn btn--primary btn--lg">Send Message</button>
          </form>
        </div>
      </section>

    </div>
  );
}

export default HomePage;
