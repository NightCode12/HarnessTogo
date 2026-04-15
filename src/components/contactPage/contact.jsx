import { useState } from "react";
import "../../assets/style/contact.css";

function Contact() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    company: "",
    message: "",
  });

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const onSubmit = (e) => { e.preventDefault(); };

  return (
    <div className="ct">
      {/* ── Hero ── */}
      <section className="ct-hero">
        <div className="ct-hero__glow" />
        <div className="container ct-hero__inner">
          <span className="tag">Get in Touch</span>
          <h1>Let's <span className="gradient-text">Talk</span></h1>
          <p>
            Have a question or interested in working together? Fill out the form below
            and we'll be in touch within 24 hours.
          </p>
        </div>
      </section>

      {/* ── Main ── */}
      <section className="ct-main">
        <div className="container">
          <div className="ct-layout">
            {/* Left: Contact info */}
            <aside className="ct-info">
              <div className="ct-info__block">
                <div className="ct-info__icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </div>
                <h3>Location</h3>
                <p>PO Box 462<br />Swedesboro, NJ 08085</p>
              </div>

              <div className="ct-info__block">
                <div className="ct-info__icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </div>
                <h3>Phone</h3>
                <p><a href="tel:6094335382">(609) 433-5382</a></p>
              </div>

              <div className="ct-info__block">
                <div className="ct-info__icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                </div>
                <h3>Email</h3>
                <p><a href="mailto:contactus@harnesstogo.com">contactus@harnesstogo.com</a></p>
              </div>

              <div className="ct-info__block">
                <div className="ct-info__icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                </div>
                <h3>Response Time</h3>
                <p>Within 24 hours, Monday through Friday.</p>
              </div>
            </aside>

            {/* Right: Form card */}
            <form className="ct-form" onSubmit={onSubmit}>
              <h2>Send us a message</h2>
              <p className="ct-form__sub">Fields marked with * are required.</p>

              <div className="ct-form__row">
                <div className="field">
                  <label>First Name *</label>
                  <input type="text" name="firstName" required value={form.firstName} onChange={onChange} placeholder="John" />
                </div>
                <div className="field">
                  <label>Last Name *</label>
                  <input type="text" name="lastName" required value={form.lastName} onChange={onChange} placeholder="Doe" />
                </div>
              </div>

              <div className="ct-form__row">
                <div className="field">
                  <label>Email *</label>
                  <input type="email" name="email" required value={form.email} onChange={onChange} placeholder="you@company.com" />
                </div>
                <div className="field">
                  <label>Phone</label>
                  <input type="tel" name="phone" value={form.phone} onChange={onChange} placeholder="(555) 000-0000" />
                </div>
              </div>

              <div className="field">
                <label>Company</label>
                <input type="text" name="company" value={form.company} onChange={onChange} placeholder="Your company" />
              </div>

              <div className="field">
                <label>Message *</label>
                <textarea
                  name="message"
                  rows="6"
                  required
                  value={form.message}
                  onChange={onChange}
                  placeholder="Tell us how we can help..."
                />
              </div>

              <button type="submit" className="btn btn--primary btn--lg ct-submit">
                Send Message
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Contact;
