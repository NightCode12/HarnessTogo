import { useState } from "react";
import "../../assets/style/stories.css";
import oppyLogo from "../../assets/image/oppy.png";
import courierLogo from "../../assets/image/courier_connection.jpg";
import chadwellLogo from "../../assets/image/chadwell.webp";
import giumarraLogo from "../../assets/image/G-newlogo-3.jpeg";
import lifelinesLogo from "../../assets/image/site-sharing-image.png";
import flynnLogo from "../../assets/image/fcl.png";
import lowtideLogo from "../../assets/image/images.png";
import fruitistLogo from "../../assets/image/fruitist.webp";
import arnageLogo from "../../assets/image/Arnage.JPG";
import smallholdLogo from "../../assets/image/Smallhold.webp";

const testimonials = [
  {
    company: "Oppy",
    logo: oppyLogo,
    quote: `"We operate in fresh produce, where timing is everything and the pressure never lets up. The work is fast, perishable, and constantly moving. Togo changed the game. Their afterhours program has allowed us to extend our coverage without burning out our core team. They brought us trained professionals who actually understand the pace and complexity of produce — and they manage them for us. We've significantly reduced our operating costs, improved production, and — just as important — reduced turnover in a big way. This isn't just cost-effective support; it's operational peace of mind."`,
  },
  {
    company: "Courier Connection",
    logo: courierLogo,
    quote: `"We've always liked the idea of off-shore labor — it sounds great on paper. Lower costs, more flexibility. But in reality, it was a headache. Managing undertrained or misaligned teams overseas took up too much of our time and left us disappointed. Then came Togo. They were a game-changer. They sent us skilled, ready-to-go talent, and even more importantly — they manage that talent for us. I just explain what I need, and they handle the rest. It's as easy as that. In the medical courier business, things get complicated fast. Timeliness and accuracy are critical. Togo's team has helped us streamline operations and dramatically reduce our overhead. It's been one of the smartest business decisions we've made, and we'll absolutely be growing with them in the future."`,
  },
  {
    company: "Chadwell Supply",
    logo: chadwellLogo,
    quote: `"From the start, Togo stood out because they actually took the time to understand our business and what we needed. They're not just another logistics provider checking boxes — they're true partners who care about getting it right. Their team has real transportation expertise, and that experience is hands-on and highly involved. We're not talking to fresh hires or dealing with constant churn — we're working with knowledgeable people who stick with us and know how to deliver. They've helped us streamline complex moves, cut costs, and improve service, all without adding more work to our plate. Honestly, it's been one of the smoothest partnerships we've had in the supply chain space."`,
  },
  {
    company: "Giumarra Companies",
    person: "Mike Walsh",
    logo: giumarraLogo,
    quote: `"Togo saved me a ton of time and money while creating a path to the most impactful solution. In addition to executing the analysis and design required to generate the best supply chain strategy, they introduced us directly to vendors and suppliers that made it come to life. It's great having a company like Togo in your corner to bounce problems and ideas off of without having to pay a consultant per hour. They have vital industry experience and connections that I can pull from before determining where to allocate my resources, and when in a bind, they can execute the strategy on my behalf so I can protect my teams operational bandwidth and maintain a lean profile."`,
  },
  {
    company: "Lifelines",
    person: "Michael Weiss, VP of Supply Chain",
    logo: lifelinesLogo,
    quote: `"Our organization is growing quickly and we needed a full-service 3PL with a facility on the east coast to store and distribute at the pallet and case level. The Togo team had been a part of my network for a while at that point and I had decided to include them in the search for the right provider. The team gathered a complete understanding of the project scope and desired outcome and lined up providers that met those requirements. Togo then introduced me directly to one of the 3PL's and scheduled a tour of their facility. Not long after, we began moving all of our product to this 3PL and have developed a custom program that exceeds our expectations. The best part is, Togo didn't cost me a dime!"`,
  },
  {
    company: "The Flynn Company",
    person: "David Ricci",
    logo: flynnLogo,
    quote: `"Togo stepped up when we needed them! One of my oldest clients was planning a new +-100,000 SF facility to support their growing manufacturing business and several east coast locations were under consideration. Site selection required a supply chain analysis for these locations on a very tight timeline. Togo mobilized quickly to provide labor and wage analysis, including accessibility of skilled and unskilled labor, and hourly wage comparisons by location. This was bundled with a detailed breakdown of logistics costs for ocean, drayage, and surface transportation by location. The data was presented in a clear and concise format that helped us make an educated decision on the best location to site this facility. Their process and proprietary data sets them apart from their competition and added real value for me and my client."`,
  },
  {
    company: "Low Tides Ocean Products",
    person: "Elizabeth Ackmann, Co-Founder & COO",
    logo: lowtideLogo,
    quote: `"As new company, just a few years old, we needed supply chain expertise and support to get our product to market in a cost-effective manner. We had most of our resources focused on product development, marketing, sales, and finance, with little support for supply chain and logistics. The Togo team prepared a plan to analyze our current supply chain and design the most effective model to meet our customers' needs and at the right price. One the strategy was approved, Togo engaged new and existing vendors including ocean carriers, drayage providers, warehousing, and transportation partners to bring the strategy into action. Togo stepped in there as well by providing fractional operations and supply chain leadership so we could focus our energy elsewhere. This saved us a great deal of time and money."`,
  },
  {
    company: "The Fruitist",
    person: "Brian Haley",
    logo: fruitistLogo,
    quote: `"As a shipper with an unpredictable supply chain it is imperative that we have partners who are experienced, agile, and problem solvers. The Togo team has been an extension of my team for years now and have solved for some of the biggest challenges we have faced. Their network and expertise have enabled The Fruitist to grow our business at a competitive price point into major retailers across the country. Instead of investing a great deal of time money and energy into our supply chain, we've been able to invest in sales, marketing, and product development while leveraging the Togo crew as our supply chain control center."`,
  },
  {
    company: "Arnage Motorsports",
    person: "George Carr",
    logo: arnageLogo,
    quote: `"In the world of racing, every second counts. Juggling repairs, customer demands, and tight deadlines leaves little room for logistical headaches. Finding the right parts fast, especially under pressure, used to be a constant worry. Ed and his team at Togo were the experts we never knew we needed. They don't just handle logistics; they understand the unique challenges of our business. Togo streamlined our logistics, helping us choose the right provider to balance speed and risk plus freeing us up to run our business. Now, thanks to Togo, we can focus on winning races."`,
  },
  {
    company: "Smallhold",
    person: "Tyler Fitzgerald",
    logo: smallholdLogo,
    quote: `"As a rapidly expanding company in a competitive market, establishing a sustainable and profitable supply chain presented significant challenges. Initially, we struggled with achieving the necessary cost of goods sold due to our lack of scale. This is where Togo, with its comprehensive Integrated Supply Chain service portfolio, stepped in to transform our operations. The Togo team began by crafting a visionary future state for our supply chain. Leveraging their extensive network, they efficiently filled our critical gaps by sourcing the right partners. Alex and the Togo team have been indispensable to our growth."`,
  },
];

function Stories() {
  const [active, setActive] = useState(0);

  const prev = () => setActive((active - 1 + testimonials.length) % testimonials.length);
  const next = () => setActive((active + 1) % testimonials.length);

  return (
    <div className="st">
      <section className="st-hero">
        <div className="container">
          <h1>DON'T JUST TAKE OUR WORD FOR IT...</h1>
          <p>See what our partners have to say about working with Togo.</p>
        </div>
      </section>

      <section className="st-carousel">
        <div className="container">
          <div className="st-card">
            <div className="st-card__top">
              <div className="st-card__logo">
                <img src={testimonials[active].logo} alt={testimonials[active].company} />
              </div>
              <div className="st-card__quote-icon">
                <svg viewBox="0 0 40 32" fill="currentColor"><path d="M0 32V18.4C0 12.27 1.2 7.6 3.6 4.4S10 0 15.2 0l1.6 6.4C13.07 7.47 11.2 9.87 10.4 13.6h6.4V32H0Zm22.4 0V18.4c0-6.13 1.2-10.8 3.6-14s5.47-4.4 9.2-4.4L36.8 6.4C33.07 7.47 31.2 9.87 30.4 13.6h6.4V32H22.4Z" /></svg>
              </div>
            </div>
            <div className="st-card__body">
              <blockquote className="st-card__text">
                {testimonials[active].quote}
              </blockquote>
            </div>
            <div className="st-card__author">
              {testimonials[active].person && (
                <span className="st-card__person">{testimonials[active].person}</span>
              )}
              <span className="st-card__company">{testimonials[active].company}</span>
            </div>
          </div>

          <div className="st-nav">
            <button className="st-nav__btn" onClick={prev} aria-label="Previous">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6" /></svg>
            </button>
            <div className="st-nav__counter">
              {active + 1} / {testimonials.length}
            </div>
            <button className="st-nav__btn" onClick={next} aria-label="Next">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18l6-6-6-6" /></svg>
            </button>
          </div>

          <div className="st-pills">
            {testimonials.map((t, i) => (
              <button
                key={i}
                className={`st-pill ${i === active ? "st-pill--active" : ""}`}
                onClick={() => setActive(i)}
              >
                {t.company}
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Stories;
