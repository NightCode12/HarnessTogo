import { useState } from "react";
import "../../assets/style/create.css";

const STEPS = [
  "Project Vision",
  "Users & Problem",
  "Constraints",
  "Features",
  "Non-Functional",
  "Design & UX",
  "Tech Preferences",
  "Additional Notes",
  "Review & Submit",
];

const APP_TYPES = ["Web Application", "Mobile App (iOS)", "Mobile App (Android)", "Cross-Platform Mobile", "Desktop Application", "API / Backend Service", "AI / ML Product", "Other"];
const PRIORITIES = ["Must Have", "Should Have", "Nice to Have"];
const COMPLIANCE = ["GDPR", "HIPAA", "SOC 2", "PCI-DSS", "CCPA", "None / Not sure"];
const AUTH_METHODS = ["Email / Password", "Google OAuth", "Apple Sign-In", "GitHub", "Microsoft / Azure AD", "SSO / SAML", "Magic Link", "Phone / SMS OTP", "None needed"];
const INTEGRATIONS = ["Stripe / Payments", "Google Maps", "SendGrid / Email", "Twilio / SMS", "AWS S3 / File Storage", "Analytics (GA, Mixpanel)", "CRM (Salesforce, HubSpot)", "Slack", "Zapier", "QuickBooks", "Shopify", "Other"];

const initialForm = {
  // Step 1 - Project Vision
  yourName: "", email: "", company: "", appName: "", appType: "Web Application", description: "",
  // Step 2 - Users & Problem
  targetUsers: "", problem: "", success: "",
  // Step 3 - Constraints
  budget: "", timeline: "", team: "", compliance: [], otherCompliance: "",
  // Step 4 - Features
  features: [{ story: "", priority: "Must Have", criteria: "" }],
  // Step 5 - Non-Functional
  performance: "", scalability: "", uptime: "", security: "", accessibility: "",
  // Step 6 - Design & UX
  visualStyle: "", brandColors: "", typography: "", inspiration: "", screens: "",
  // Step 7 - Tech Preferences
  techPrefs: "", auth: [], integrations: [],
  // Step 8 - Additional Notes
  notes: "",
};

function Create() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState(initialForm);

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));
  const toggle = (k, v) =>
    setForm((f) => ({
      ...f,
      [k]: f[k].includes(v) ? f[k].filter((x) => x !== v) : [...f[k], v],
    }));

  const updateFeature = (i, k, v) => {
    const features = [...form.features];
    features[i] = { ...features[i], [k]: v };
    set("features", features);
  };
  const addFeature = () => set("features", [...form.features, { story: "", priority: "Must Have", criteria: "" }]);
  const removeFeature = (i) => form.features.length > 1 && set("features", form.features.filter((_, idx) => idx !== i));

  const next = () => setStep((s) => Math.min(s + 1, STEPS.length - 1));
  const back = () => setStep((s) => Math.max(s - 1, 0));
  const onSubmit = (e) => { e.preventDefault(); };

  return (
    <div className="cr">
      {/* ── Hero ── */}
      <section className="cr-hero">
        <div className="cr-hero__glow" />
        <div className="container cr-hero__inner">
          <span className="tag">Custom Solution Development</span>
          <h1>Tell Us What You Need.<br /><span className="gradient-text">We'll Build It.</span></h1>
          <p>Walk us through your vision, requirements, and constraints. We'll design a custom solution built for how your business actually operates.</p>

          <div className="cr-hero__badges">
            <div className="cr-hero__badge">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 11l3 3L22 4" /><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" /></svg>
              9-Step Guided Process
            </div>
            <div className="cr-hero__badge">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" /><path d="M15 9l-6 6M9 9l6 6" /></svg>
              No Commitment Required
            </div>
            <div className="cr-hero__badge">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
              Response Within 2 Days
            </div>
          </div>
        </div>
      </section>

      {/* ── How It Works ── */}
      <section className="cr-how">
        <div className="container">
          <div className="cr-how__grid">
            {[
              { num: "1", title: "Share Your Vision", desc: "Describe the application, who it's for, and the problem it solves." },
              { num: "2", title: "Define What Matters", desc: "Prioritize features, set constraints, and share your technical preferences." },
              { num: "3", title: "We Take It From Here", desc: "Our team reviews your submission and reaches out within 2 business days." },
            ].map((s, i) => (
              <div className="cr-how__card" key={i}>
                <div className="cr-how__num">{s.num}</div>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Wizard ── */}
      <section className="cr-wizard">
        <div className="container">
          <div className="cr-wizard__header">
            <div className="cr-wizard__brand">
              <div className="cr-wizard__logo">
                <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.39 7.36H22l-6.19 4.5 2.39 7.36L12 16.73l-6.19 4.49 2.39-7.36L2 9.36h7.61z" /></svg>
              </div>
              <div>
                <h3>TOGO</h3>
                <p>YOU HOLD THE REINS, WE PULL THE SLED</p>
              </div>
            </div>
            <p className="cr-wizard__sub">Tell us about your project and we'll bring it to life. Fields marked with <span>*</span> are required.</p>
          </div>

          {/* Progress */}
          <div className="cr-progress">
            <div className="cr-progress__bars">
              {STEPS.map((_, i) => (
                <div key={i} className={`cr-progress__bar ${i <= step ? "cr-progress__bar--done" : ""} ${i === step ? "cr-progress__bar--active" : ""}`} />
              ))}
            </div>
            <div className="cr-progress__labels">
              <span>Step {step + 1} of {STEPS.length}</span>
              <span className="cr-progress__current">{STEPS[step]}</span>
            </div>
          </div>

          <form className="cr-form" onSubmit={onSubmit}>
            {/* ── Step 1: Project Vision ── */}
            {step === 0 && (
              <div className="cr-step">
                <h2>Project Vision</h2>
                <div className="cr-row">
                  <div className="field">
                    <label>Your Name *</label>
                    <input type="text" required value={form.yourName} onChange={(e) => set("yourName", e.target.value)} placeholder="Jane Smith" />
                  </div>
                  <div className="field">
                    <label>Email *</label>
                    <input type="email" required value={form.email} onChange={(e) => set("email", e.target.value)} placeholder="jane@company.com" />
                  </div>
                </div>
                <div className="field">
                  <label>Company / Organization</label>
                  <input type="text" value={form.company} onChange={(e) => set("company", e.target.value)} placeholder="Acme Corp" />
                </div>
                <div className="field">
                  <label>Application Name *</label>
                  <p className="field__hint">A working title is fine — we can refine it later.</p>
                  <input type="text" required value={form.appName} onChange={(e) => set("appName", e.target.value)} placeholder="e.g., InventoryPro, TaskFlow" />
                </div>
                <div className="field">
                  <label>Application Type *</label>
                  <select value={form.appType} onChange={(e) => set("appType", e.target.value)}>
                    {APP_TYPES.map((t) => <option key={t}>{t}</option>)}
                  </select>
                </div>
                <div className="field">
                  <label>Describe Your Application *</label>
                  <p className="field__hint">In 2-3 sentences, what does it do or who is it for?</p>
                  <textarea required rows="4" value={form.description} onChange={(e) => set("description", e.target.value)} placeholder="e.g., A real-time inventory management tool for retail businesses that tracks stock levels, automates reorder alerts, and provides sales analytics." />
                </div>
              </div>
            )}

            {/* ── Step 2: Users & Problem ── */}
            {step === 1 && (
              <div className="cr-step">
                <h2>Users & Problem</h2>
                <div className="field">
                  <label>Who are your target users? *</label>
                  <p className="field__hint">Describe the primary persona. Be as specific as possible.</p>
                  <textarea required rows="3" value={form.targetUsers} onChange={(e) => set("targetUsers", e.target.value)} placeholder="e.g., Small business owners managing 1-5 retail stores, aged 35-55, moderately tech-savvy." />
                </div>
                <div className="field">
                  <label>What problem does this solve? *</label>
                  <p className="field__hint">What pain or inefficiency exists today?</p>
                  <textarea required rows="3" value={form.problem} onChange={(e) => set("problem", e.target.value)} placeholder="e.g., Manual inventory tracking leads to frequent stockouts, over-ordering, and lost sales." />
                </div>
                <div className="field">
                  <label>What does success look like? *</label>
                  <p className="field__hint">How will you know this project succeeded? Think outcomes, not features.</p>
                  <textarea required rows="3" value={form.success} onChange={(e) => set("success", e.target.value)} placeholder="e.g., Users reduce stockouts by 30%, save 4+ hours per week, reach 500 active users in 6 months." />
                </div>
              </div>
            )}

            {/* ── Step 3: Constraints ── */}
            {step === 2 && (
              <div className="cr-step">
                <h2>Constraints</h2>
                <div className="field">
                  <label>Budget Range *</label>
                  <p className="field__hint">Approximate budget for initial development.</p>
                  <input type="text" required value={form.budget} onChange={(e) => set("budget", e.target.value)} placeholder="e.g., $20K-$40K for MVP, $80K total for v1.0" />
                </div>
                <div className="field">
                  <label>Desired Timeline *</label>
                  <p className="field__hint">When do you need the MVP and/or full launch?</p>
                  <input type="text" required value={form.timeline} onChange={(e) => set("timeline", e.target.value)} placeholder="e.g., MVP by March 2026, full launch by June 2026" />
                </div>
                <div className="field">
                  <label>Team Preferences</label>
                  <p className="field__hint">Do you have in-house developers? Preferences for team structure?</p>
                  <textarea rows="3" value={form.team} onChange={(e) => set("team", e.target.value)} placeholder="e.g., We have a designer in-house, need full dev team. Prefer weekly syncs." />
                </div>
                <div className="field">
                  <label>Compliance Requirements</label>
                  <p className="field__hint">Check all that apply</p>
                  <div className="checkbox-grid">
                    {COMPLIANCE.map((c) => (
                      <label className="cb" key={c}>
                        <input type="checkbox" checked={form.compliance.includes(c)} onChange={() => toggle("compliance", c)} />
                        <span className="cb__box"><svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 6l3 3 5-6" /></svg></span>
                        <span>{c}</span>
                      </label>
                    ))}
                  </div>
                </div>
                <div className="field">
                  <label>Other Compliance</label>
                  <input type="text" value={form.otherCompliance} onChange={(e) => set("otherCompliance", e.target.value)} placeholder="Any other regulatory requirements..." />
                </div>
              </div>
            )}

            {/* ── Step 4: Features ── */}
            {step === 3 && (
              <div className="cr-step">
                <h2>Features</h2>
                <p className="cr-step__intro">List each feature as a user story. Prioritize each one to help us plan the build phases.</p>
                {form.features.map((feat, i) => (
                  <div className="cr-feature" key={i}>
                    <div className="cr-feature__header">
                      <span className="cr-feature__label">FEATURE {i + 1}</span>
                      {form.features.length > 1 && (
                        <button type="button" className="cr-feature__remove" onClick={() => removeFeature(i)}>
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6L6 18M6 6l12 12" /></svg>
                        </button>
                      )}
                    </div>
                    <div className="field">
                      <label>User Story</label>
                      <p className="field__hint">"As a [role], I want [action] so that [benefit]"</p>
                      <textarea rows="3" value={feat.story} onChange={(e) => updateFeature(i, "story", e.target.value)} placeholder="As a store owner, I want to see real-time stock levels so that I can make informed purchasing decisions." />
                    </div>
                    <div className="cr-row">
                      <div className="field">
                        <label>Priority</label>
                        <select value={feat.priority} onChange={(e) => updateFeature(i, "priority", e.target.value)}>
                          {PRIORITIES.map((p) => <option key={p}>{p}</option>)}
                        </select>
                      </div>
                      <div className="field">
                        <label>Acceptance Criteria</label>
                        <p className="field__hint">How do we know this feature is done?</p>
                        <input type="text" value={feat.criteria} onChange={(e) => updateFeature(i, "criteria", e.target.value)} placeholder="e.g., Dashboard shows live count per SKU, updated within 30s" />
                      </div>
                    </div>
                  </div>
                ))}
                <button type="button" className="cr-feature__add" onClick={addFeature}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14M5 12h14" /></svg>
                  Add Another Feature
                </button>
              </div>
            )}

            {/* ── Step 5: Non-Functional ── */}
            {step === 4 && (
              <div className="cr-step">
                <h2>Non-Functional</h2>
                {[
                  { k: "performance", label: "Performance Requirements", hint: "Page load speed, API response time, etc.", placeholder: "e.g., Pages load in under 2 seconds, API responses under 200ms" },
                  { k: "scalability", label: "Scalability Expectations", hint: "How many users do you expect over time?", placeholder: "e.g., 1,000 users at launch, 50,000 within 2 years" },
                  { k: "uptime", label: "Availability / Uptime", hint: "How critical is uptime for your business?", placeholder: "e.g., 99.9% uptime, critical during business hours" },
                  { k: "security", label: "Security Requirements", hint: "Encryption, 2FA, audit logging, penetration testing, etc.", placeholder: "e.g., Data encrypted at rest, 2FA for admin users, quarterly penetration testing", rows: 3 },
                  { k: "accessibility", label: "Accessibility Requirements", hint: "Do you need to meet specific accessibility standards?", placeholder: "e.g., WCAG 2.1 AA compliant, screen reader support" },
                ].map(({ k, label, hint, placeholder, rows }) => (
                  <div className="field" key={k}>
                    <label>{label}</label>
                    <p className="field__hint">{hint}</p>
                    {rows ? (
                      <textarea rows={rows} value={form[k]} onChange={(e) => set(k, e.target.value)} placeholder={placeholder} />
                    ) : (
                      <input type="text" value={form[k]} onChange={(e) => set(k, e.target.value)} placeholder={placeholder} />
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* ── Step 6: Design & UX ── */}
            {step === 5 && (
              <div className="cr-step">
                <h2>Design & UX</h2>
                <div className="field">
                  <label>Visual Style & Mood</label>
                  <p className="field__hint">Describe the look and feel you want.</p>
                  <textarea rows="3" value={form.visualStyle} onChange={(e) => set("visualStyle", e.target.value)} placeholder="e.g., Clean and modern, professional but friendly, dark mode preferred, minimalist" />
                </div>
                <div className="cr-row">
                  <div className="field">
                    <label>Brand Colors</label>
                    <p className="field__hint">Hex codes or color descriptions.</p>
                    <input type="text" value={form.brandColors} onChange={(e) => set("brandColors", e.target.value)} placeholder="e.g., Primary: #009BDE" />
                  </div>
                  <div className="field">
                    <label>Typography</label>
                    <input type="text" value={form.typography} onChange={(e) => set("typography", e.target.value)} placeholder="e.g., Inter for UI, monospace for code" />
                  </div>
                </div>
                <div className="field">
                  <label>Inspiration & References</label>
                  <p className="field__hint">Apps, websites, or designs you admire.</p>
                  <textarea rows="3" value={form.inspiration} onChange={(e) => set("inspiration", e.target.value)} placeholder="e.g., Notion's clean layout, Linear's speed, Shopify's dashboard UX" />
                </div>
                <div className="field">
                  <label>Key Screens & User Flows</label>
                  <p className="field__hint">Describe the main pages/screens and how users will navigate.</p>
                  <textarea rows="5" value={form.screens} onChange={(e) => set("screens", e.target.value)} placeholder={`e.g.,\n1. Landing page with demo video and pricing\n2. Sign up → onboarding wizard (3 steps)\n3. Dashboard with KPI cards and charts\n4. Inventory list with search/filter`} />
                </div>
              </div>
            )}

            {/* ── Step 7: Tech Preferences ── */}
            {step === 6 && (
              <div className="cr-step">
                <h2>Tech Preferences</h2>
                <div className="field">
                  <label>Technology Preferences</label>
                  <p className="field__hint">If you have preferences or existing systems, let us know. Otherwise, we'll recommend the best fit.</p>
                  <textarea rows="3" value={form.techPrefs} onChange={(e) => set("techPrefs", e.target.value)} placeholder="e.g., We prefer React/Node.js, already have an AWS account. Or: No preference, please recommend." />
                </div>
                <div className="field">
                  <label>Authentication Methods</label>
                  <p className="field__hint">How should users log in?</p>
                  <div className="checkbox-grid">
                    {AUTH_METHODS.map((m) => (
                      <label className="cb" key={m}>
                        <input type="checkbox" checked={form.auth.includes(m)} onChange={() => toggle("auth", m)} />
                        <span className="cb__box"><svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 6l3 3 5-6" /></svg></span>
                        <span>{m}</span>
                      </label>
                    ))}
                  </div>
                </div>
                <div className="field">
                  <label>Third-Party Integrations</label>
                  <p className="field__hint">Which services does your app need to connect with?</p>
                  <div className="checkbox-grid">
                    {INTEGRATIONS.map((m) => (
                      <label className="cb" key={m}>
                        <input type="checkbox" checked={form.integrations.includes(m)} onChange={() => toggle("integrations", m)} />
                        <span className="cb__box"><svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 6l3 3 5-6" /></svg></span>
                        <span>{m}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* ── Step 8: Additional Notes ── */}
            {step === 7 && (
              <div className="cr-step">
                <h2>Additional Notes</h2>
                <div className="field">
                  <label>Additional Notes, Files, or Context</label>
                  <p className="field__hint">Anything else we should know? Existing documents, mockups, competitor analysis, or special requirements.</p>
                  <textarea rows="8" value={form.notes} onChange={(e) => set("notes", e.target.value)} placeholder={`e.g.,\n- We have wireframes in Figma (will share link)\n- Need to migrate data from existing Excel system\n- Main competitor is XYZ — we need feature parity plus better UX\n- Legal review required before launch`} />
                </div>
              </div>
            )}

            {/* ── Step 9: Review & Submit ── */}
            {step === 8 && (
              <div className="cr-step">
                <h2>Review & Submit</h2>
                <div className="cr-review">
                  <div className="cr-review__group">
                    <h4>Project</h4>
                    <ul>
                      <li><strong>Name:</strong> {form.appName || "—"}</li>
                      <li><strong>Type:</strong> {form.appType}</li>
                      <li><strong>Contact:</strong> {form.yourName} · {form.email}</li>
                      {form.company && <li><strong>Company:</strong> {form.company}</li>}
                    </ul>
                  </div>
                  {form.targetUsers && (
                    <div className="cr-review__group">
                      <h4>Users & Problem</h4>
                      <p>{form.targetUsers}</p>
                    </div>
                  )}
                  {form.budget && (
                    <div className="cr-review__group">
                      <h4>Constraints</h4>
                      <ul>
                        <li><strong>Budget:</strong> {form.budget}</li>
                        <li><strong>Timeline:</strong> {form.timeline}</li>
                        {form.compliance.length > 0 && <li><strong>Compliance:</strong> {form.compliance.join(", ")}</li>}
                      </ul>
                    </div>
                  )}
                  {form.features.some((f) => f.story) && (
                    <div className="cr-review__group">
                      <h4>Features ({form.features.filter((f) => f.story).length})</h4>
                      <ul>
                        {form.features.filter((f) => f.story).map((f, i) => (
                          <li key={i}><strong>[{f.priority}]</strong> {f.story.slice(0, 80)}{f.story.length > 80 ? "..." : ""}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {form.auth.length > 0 && (
                    <div className="cr-review__group">
                      <h4>Tech</h4>
                      <ul>
                        <li><strong>Auth:</strong> {form.auth.join(", ")}</li>
                        {form.integrations.length > 0 && <li><strong>Integrations:</strong> {form.integrations.join(", ")}</li>}
                      </ul>
                    </div>
                  )}
                </div>
                <div className="cr-review__notice">
                  Ready to submit? We'll review your project brief and reach out within 2 business days.
                </div>
              </div>
            )}

            {/* Navigation */}
            <div className="cr-nav">
              <button type="button" className="cr-nav__btn cr-nav__btn--back" onClick={back} disabled={step === 0}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6" /></svg>
                Back
              </button>
              <button type="button" className="cr-nav__btn cr-nav__btn--save">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" /><polyline points="17 21 17 13 7 13 7 21" /><polyline points="7 3 7 8 15 8" /></svg>
                Save
              </button>
              {step < STEPS.length - 1 ? (
                <button type="button" className="btn btn--primary cr-nav__btn cr-nav__btn--next" onClick={next}>
                  Next
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18l6-6-6-6" /></svg>
                </button>
              ) : (
                <button type="submit" className="btn btn--primary cr-nav__btn cr-nav__btn--submit">
                  Submit Project
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </button>
              )}
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}

export default Create;
