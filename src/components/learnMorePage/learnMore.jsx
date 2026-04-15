import { useEffect, useState } from "react";
import "../../assets/style/learnMore.css";

const compareData = [
  {
    title: "Hiring In-House",
    items: ["No recruiting delays", "No training burden", "No management overhead", "Scale up or down as needed"],
  },
  {
    title: "Offshore Outsourcing",
    items: ["US-based leadership", "Industry expertise (17+ years avg)", "We manage the team", "Accountability you can trust", "150+ handpicked engineers in our network — no search required"],
  },
  {
    title: "Buying Software",
    items: ["No implementation project", "No learning curve", "No staffing that tool", "You get outcomes, not software"],
  },
  {
    title: "Big Consulting",
    items: ["We execute, not just advise", "Affordable for mid-market", "Senior people do the work", "Results, not reports"],
  },
];

function LearnMore() {
  const [compareIndex, setCompareIndex] = useState(0);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("in-view"); }),
      { threshold: 0.1, rootMargin: "0px 0px -60px 0px" }
    );
    document.querySelectorAll("[data-animate]").forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <div className="lm">
      {/* ─── HERO ─── */}
      <section id="learn-more" className="lm-hero">
        <div className="container">
          <div className="lm-hero__inner" data-animate="fade-up">
            <h1>Learn More</h1>
            <p>
              At Togo Resource Group, we take full ownership of the processes that slow you
              down — so you can focus on <strong>growing your business</strong>. Whether you're
              buried in routine tasks, struggling to scale without adding headcount, or need
              expert leadership without the full-time commitment, we become an extension of
              your team. Through our combination of experienced domestic leadership, dedicated
              staffing, and AI-powered automation, we handle everything from logistics and
              supply chain to finance, operations, customer service, and sales support. The
              result? Your best people freed from low-value work, operations that run 24/7,
              and measurable improvements in time, cost, and accuracy — all billed monthly
              with no long-term contracts.
            </p>
          </div>
        </div>
      </section>

      {/* ─── WHAT ARE YOU BUYING ─── */}
      <section className="lm-buying">
        <div className="container">
          <h2 data-animate="fade-up">What are you buying?</h2>
          <p className="lm-buying__intro" data-animate="fade-up">
            An <strong>experienced team</strong> that becomes part of your team — serving as
            expert <strong>efficiency creators</strong> and <strong>productivity drivers</strong> through
            the deployment of people, process, and technology.
          </p>

          <div className="lm-buying__callout" data-animate="fade-up">
            <p>Paid as a <span className="highlight">monthly service</span> at a fraction of the cost of doing it yourself.</p>
          </div>

          <div className="lm-buying__compare" data-animate="fade-up">
            <div className="lm-buying__card lm-buying__card--red">
              <h3>WE'RE NOT:</h3>
              <ul>
                <li><span className="x">&#10005;</span> Selling software you have to implement</li>
                <li><span className="x">&#10005;</span> Sending bodies you have to manage</li>
                <li><span className="x">&#10005;</span> Asking you to figure it out</li>
              </ul>
            </div>
            <div className="lm-buying__card lm-buying__card--green">
              <h3>WE ARE:</h3>
              <ul>
                <li><span className="check">&#10003;</span> Taking ownership of your processes</li>
                <li><span className="check">&#10003;</span> Delivering results, not just resources</li>
                <li><span className="check">&#10003;</span> Continuously improving your operations</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ─── STATS BANNER ─── */}
      <section className="lm-stats" data-animate="fade-up">
        <div className="container">
          <h2>This process isn't your<br />problem any more.</h2>
          <div className="lm-stats__grid">
            {[
              { num: "24/7", label: "Coverage + Support" },
              { num: "100+", label: "Years Combined Experience" },
              { num: "17+", label: "Avg Years per Employee" },
            ].map((s, i) => (
              <div className="lm-stats__item" key={i}>
                <span className="lm-stats__num">{s.num}</span>
                <span className="lm-stats__label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── DEDICATED STAFFING ─── */}
      <section className="lm-staffing">
        <div className="container">
          <h2 data-animate="fade-up">Dedicated Staffing</h2>
          <p className="lm-staffing__intro" data-animate="fade-up">
            <strong>We don't just provide people</strong> — we enable them to perform at higher
            levels than traditional BPO
          </p>

          <div className="lm-staffing__grid" data-animate="fade-up">
            {[
              {
                title: "Hire & Vet",
                items: [
                  "International: Stringent evaluation — written & verbal tests, skilled labor matching, role alignment to ensure quality",
                  "Domestic: Industry veterans for onsite strategic roles, fractional leadership, and expert SME needs",
                ],
              },
              {
                title: "Train & Certify",
                items: [
                  "Custom training modules built around your processes, systems, and toolsets — not generic BPO playbooks",
                ],
              },
              {
                title: "Deploy & Integrate",
                items: [
                  "They become part of your team — using your email, your tools, your systems, indistinguishable from internal staff",
                ],
              },
              {
                title: "Manage & Optimize",
                items: [
                  "Ongoing oversight: performance management, and continuous improvement — so you don't have to",
                ],
              },
            ].map((col, i) => (
              <div className="lm-staffing__col" key={i}>
                <h4>{col.title}</h4>
                {col.items.map((item, j) => (
                  <p key={j}>{item}</p>
                ))}
              </div>
            ))}
          </div>

          <div className="lm-staffing__bottom" data-animate="fade-up">
            <div className="lm-staffing__box">
              <h4>THE TOGO DIFFERENCE</h4>
              <p>
                Traditional BPO gives you bodies. We give you a fully managed team —
                trained on your business, embedded in your operations, and held accountable
                to results. You get outcomes at a fraction of the cost — far less expensive
                & safer than doing it yourself.
              </p>
            </div>
            <div className="lm-staffing__box">
              <h4>SMART DEPLOYMENT</h4>
              <p>
                Strategic scheduling means maximum coverage at the lowest cost. You get
                redundancy and reliability without paying for idle time.
              </p>
              <div className="lm-staffing__deploy-grid">
                {[
                  { title: "Utilization Discounts", desc: "Cost-effective execution for routine tasks at significantly lower costs." },
                  { title: "Offshore Talent", desc: "Trained on your way of working. Managed by US leadership." },
                  { title: "Domestic Talent", desc: "Best deployed for strategic leadership, client-facing, and remote expertise. Subject matter experts where you need frontline knowledge." },
                ].map((d, i) => (
                  <div className="lm-staffing__deploy-item" key={i}>
                    <h5>{d.title}</h5>
                    <p>{d.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── DOMESTIC LEADERSHIP ─── */}
      <section className="lm-leadership">
        <div className="container">
          <div data-animate="fade-up">
            <h2>Domestic <span className="gradient-text">Leadership</span></h2>
            <p className="lm-leadership__intro">
              Experts in process engineering and execution — with decades of leadership
              across industries and functions
            </p>
          </div>

          <h3 className="lm-leadership__sub" data-animate="fade-up">WHAT WE BRING</h3>
          <div className="lm-leadership__grid" data-animate="fade-up">
            {[
              { title: "Executive Level Experience", desc: "Years of high-level leadership across multiple industries — touching all functions from operations to finance to sales." },
              { title: "Process Engineering & Design", desc: "Years of high-level leadership across multiple industries — touching all functions from operations to finance." },
              { title: "People Development & Management", desc: "Proven track record building, training, and leading high performing teams. We know how to get the best out of people." },
              { title: "Functional Subject Matter Experts", desc: "Specialists in logistics, finance, operations, customer service, sales — not generalists learning on the job." },
            ].map((item, i) => (
              <div className="lm-leadership__card" key={i}>
                <h4>{item.title}</h4>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="lm-leader" data-animate="fade-up">
            <h3>YOUR DEDICATED LEADER</h3>
            <div className="lm-leader__grid">
              {[
                { title: "Single Point of Contact", desc: "One person who knows your business inside and out" },
                { title: "Manager of Your Remote Team", desc: "One person who knows your business inside and out" },
                { title: "Lead Advisor", desc: "Strategic guidance on process improvement and optimization" },
              ].map((item, i) => (
                <div className="lm-leader__card" key={i}>
                  <h4>{item.title}</h4>
                  <p>{item.desc}</p>
                </div>
              ))}
              <div className="lm-leader__card lm-leader__card--highlight">
                <h4>THE TOGO DIFFERENCE</h4>
                <p>
                  Traditional BPO team leads are junior managers. Our leaders are senior
                  operational management and design experts. They don't just manage your
                  team, they elevate its performance and results.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── WHAT WE TAKE OFF YOUR PLATE ─── */}
      <section className="lm-plate">
        <div className="container">
          <h2 data-animate="fade-up">What We <span className="gradient-text">Take Off Your Plate</span></h2>
          <h3 className="lm-plate__sub" data-animate="fade-up">HOW WE ENGAGE</h3>

          <div className="lm-plate__grid" data-animate="fade-up">
            {[
              { title: "Process Outsource", desc: "Individual tasks and workflows. You define the process, we execute it." },
              { title: "Departmental Outsource", desc: "Full function ownership. We manage an entire department or team on your behalf." },
              { title: "Strategic Outsourcing", desc: "Integrated programs with leadership. We design, build, and optimize alongside you." },
              { title: "AI Quick Build", desc: "One automation engineer. Flat fee. No monthly commitment required. The fastest way to see what Togo can do inside your business." },
            ].map((item, i) => (
              <div className="lm-plate__card" key={i}>
                <h4>{item.title}</h4>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── WHY CLIENTS CHOOSE TOGO ─── */}
      <section className="lm-compare">
        <div className="container">
          <h2 data-animate="fade-up">Why Clients Choose Togo</h2>

          {/* Desktop: full table */}
          <div className="lm-compare__table lm-compare__desktop">
            <div className="lm-compare__header">
              {compareData.map((col, i) => (
                <div className="lm-compare__th" key={i}>
                  <span className="lm-compare__vs">vs.</span>
                  <span>{col.title}</span>
                </div>
              ))}
            </div>
            <div className="lm-compare__body">
              {Array.from({ length: Math.max(...compareData.map(c => c.items.length)) }).map((_, rowIdx) => (
                <div className="lm-compare__row" key={rowIdx}>
                  {compareData.map((col, colIdx) => (
                    <div className="lm-compare__td" key={colIdx}>
                      {col.items[rowIdx] && <span>&#10003; {col.items[rowIdx]}</span>}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Mobile: swipeable cards */}
          <div className="lm-compare__mobile">
            <div className="lm-compare__card">
              <div className="lm-compare__card-header">
                <button
                  className="lm-compare__nav-btn"
                  onClick={() => setCompareIndex((compareIndex - 1 + compareData.length) % compareData.length)}
                  aria-label="Previous"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6" /></svg>
                </button>
                <div className="lm-compare__card-title">
                  <span className="lm-compare__vs">vs.</span>
                  <h3>{compareData[compareIndex].title}</h3>
                </div>
                <button
                  className="lm-compare__nav-btn"
                  onClick={() => setCompareIndex((compareIndex + 1) % compareData.length)}
                  aria-label="Next"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18l6-6-6-6" /></svg>
                </button>
              </div>
              <ul className="lm-compare__card-list">
                {compareData[compareIndex].items.map((item, i) => (
                  <li key={i}>&#10003; {item}</li>
                ))}
              </ul>
              <div className="lm-compare__dots">
                {compareData.map((_, i) => (
                  <button
                    key={i}
                    className={`lm-compare__dot ${i === compareIndex ? "lm-compare__dot--active" : ""}`}
                    onClick={() => setCompareIndex(i)}
                    aria-label={`Go to ${compareData[i].title}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="lm-cta">
        <div className="container">
          <div className="lm-cta__inner" data-animate="fade-up">
            <div className="lm-cta__text">
              <h2>Ready To Get Started?</h2>
              <p>
                Stuck in the weeds? Struggling to scale without breaking things? We take
                ownership of your processes — from logistics to finance to customer service —
                so your best people can focus on high-value work. Let's explore what's possible.
              </p>
            </div>
            <a href="#contact" className="btn btn--primary btn--lg">GET IN TOUCH</a>
          </div>
        </div>
      </section>
    </div>
  );
}

export default LearnMore;
