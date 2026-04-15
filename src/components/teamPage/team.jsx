import { useState } from "react";
import "../../assets/style/team.css";
import heroImg from "../../assets/image/team-hero.webp";
import mikeImg from "../../assets/image/Mike.webp";
import jordanImg from "../../assets/image/jordan.webp";
import edImg from "../../assets/image/Ed.webp";
import alexImg from "../../assets/image/alex.webp";
import mattImg from "../../assets/image/matt.webp";
import patImg from "../../assets/image/Pat.webp";

const team = [
  {
    name: "Mike Fullam",
    title: "Chief Executive Officer",
    img: mikeImg,
    phone: "(201) 627-6470",
    email: "mfullam@harnesstogo.com",
    bio: "Michael has been in the Supply Chain industry since 2008 spending his first 16 years with industry leaders. Early in his career Michael developed foundational skills in operations and account management in truckload brokerage. Later, Michael rebuilt the sales function for his organization from the ground up, leading personnel in the U.S., Canada, and Latin America. The sales team deployed solutions that leveraged multiple services, including technology, air, ocean, rail, warehousing, customs, and surface transportation for shippers around the globe. After a long career with COYOTE, Michael assumed the role of Executive Vice President for Reed/TMS (acquired by Werner), a private logistics firm based in Tampa, FL specializing in asset and brokered surface transportation. He managed P&Ls in Miami, Tampa, Alabama, Pittsburgh, Philadelphia, Los Angeles, Cleveland, and Atlanta comprised of sales, operations, customer service, and carrier sales. At Togo, Michael leads the company in similar categories, with emphasis on customer acquisition and development, enterprise strategy, P&L management, business analytics and solution design, and marketing.",
  },
  {
    name: "Jordan Feld",
    title: "Chief Commercial Officer",
    img: jordanImg,
    phone: "(201) 439-1612",
    email: "jfeld@harnesstogo.com",
    bio: "Jordan began his career at C.H. Robinson in transportation, procurement, inventory management, and large account management. His time in the industry has seen him take on a wide range of roles, including leading the team for a $200 million procurement and logistics department. Over the years Jordan has developed himself into a best-in-class sales person, account manager, and relationship developer. Outside of the industry Jordan serves on the board of directors for two non-profit organizations, City Year Philadelphia, and the South Camden Theater Company. At Togo, Jordan oversees strategic account management, AR/AP, finance, and legal.",
  },
  {
    name: "Ed Mangino",
    title: "Chief Solutions Officer",
    img: edImg,
    phone: "(856) 524-8069",
    email: "emangino@harnesstogo.com",
    bio: "Over his 15 year tenure with C.H. Robinson, Ed gained invaluable experience in vendor relations, sales, solution design, implementation, commercial account management, and talent development. Ed has developed and successfully executed unique solutions to complex supply chain challenges notably in fresh cut food, produce, confectionery, and manufacturing. His most significant accomplishments include leading and developing successful teams in Philadelphia and Tampa, with a focus on growing the business while fostering professional growth among team members. At Togo, Ed is committed to spearheading sales and implementation initiatives and cultivating partnerships with vendors. He remains committed to expanding the company's business and team, ensuring success for both customers and employees.",
  },
  {
    name: "Alex Steurer",
    title: "Chief Operations Officer",
    img: alexImg,
    phone: "(201) 614-5674",
    email: "asteurer@harnesstogo.com",
    bio: "Over the course of his two decades in the industry Alex has worked and excelled in all aspects of logistics management. With Alex's experience in sales ranging, he specializes in carrier onboarding and development, as well as operations management. Serving as Director of Operations for C.H. Robinson and Reed/TMS (acquired by Werner), Alex has led and coached highly efficient and growth-centric teams for a variety of cargo, including produce, F&B, pharma, textiles, and electronics. At Togo, Alex runs point on our carrier and supplier relationships, leads the forecasting, pricing, and contract exposure analysis for all customers and suppliers, and oversees operations personnel.",
  },
  {
    name: "Matt Patterson",
    title: "Managing Partner",
    img: mattImg,
    phone: "(717) 725-6557",
    email: "mpatterson@harnesstogo.com",
    bio: "Matt Patterson is a seasoned leader having built and managed teams across multiple functions of Supply Chain in Canada and the United States. While managing a portfolio encompassing $1.5 billion in supply chain spend, he expertly managed procurement and compliance for clients spanning Food and Beverage, Automotive, and Manufacturing sectors. Matt specializes in managed solutions, RFP management, strategic pricing, contract compliance, and carrier management. At Togo, Matt will apply his 14+ years of experience across multiple service lines including Integrated Supply Chain Solutions, Consulting, Facility Solutions, and L&D.",
  },
  {
    name: "Pat Lyman",
    title: "Managing Partner",
    img: patImg,
    phone: "(813) 590-9520",
    email: "plyman@harnesstogo.com",
    bio: "Pat is an experienced logistician with over 10 years of experience designing and executing comprehensive logistics solutions in the retail and manufacturing space. He has a proven track record of helping shippers increase efficiencies, streamline their logistics processes, and reduce costs. With his expertise in business development, freight management, industrial project planning, and consulting, he has become a trusted advisor to companies looking to optimize their supply chain operations. At Togo, Pat's focus is the expansion of our Tampa FL location through strategic vendor and customer relationships, talent acquisition and development, and sales.",
  },
];

const togoStory = `In the winter of 1925, Nome, AK was struck by a deadly diphtheria outbreak that threatened the entire city. With the city's port completely closed by ice, the only way to deliver lifesaving antitoxin was a 674-mile sled dog relay through temperatures as low as 62 degrees below zero. A total of 20 mushers and countless dogs made the perilous journey that ultimately delivered 300,000 units of serum to Nome. The lead dog who ran the final leg of the relay, Balto, was hailed as a hero and even had a statue dedicated in his honor in Central Park. But it was another dog, Togo, who carried the majority of the burden and made the relay a success. Covering over 270 miles of the most dangerous stretches of Iditarod Trail, Togo was the unsung hero of the relay.`;

const togoQuote = `"The dog that often gets credit for eventually saving the town is Balto, but he just happened to run the last 55-mile leg of the race. The sled dog who did truly share of the work was Togo. His journey fought with white-out storms, was the longest by 200 miles and included a traverse across perilous Norton Sound — where he saved his team and driver in a courageous swim through ice floes." — Katy Steinmetz, Time Magazine`;

function Team() {
  const [expanded, setExpanded] = useState(null);
  const [form, setForm] = useState({ firstName: "", lastName: "", email: "", phone: "", message: "" });

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const onSubmit = (e) => e.preventDefault();

  return (
    <div className="tm">
      {/* ─── HERO ─── */}
      <section className="tm-hero">
        <img src={heroImg} alt="Togo Team" className="tm-hero__img" />
        <div className="tm-hero__overlay" />
      </section>

      {/* ─── ABOUT ─── */}
      <section className="tm-about">
        <div className="container">
          <h2>ABOUT TOGO RESOURCE GROUP</h2>
          <p>
            Togo was founded to help meet a pressing need in the supply chain industry.
            We've all seen how dire the effects can be when our supply chains are disrupted.
            Now shippers of all sizes can have access to the industry leading techniques and
            strategies that used to be reserved only for the biggest players. The Togo
            Leadership Team puts nearly five decades of supply chain experience at your
            finger tips to help tackle your toughest challenges.
          </p>
        </div>
      </section>

      {/* ─── OUR TEAM ─── */}
      <section className="tm-team">
        <div className="container">
          <h2>OUR TEAM</h2>

          {team.map((member, i) => (
            <div
              className={`tm-member ${expanded === i ? "tm-member--open" : ""}`}
              key={i}
            >
              <div className="tm-member__header" onClick={() => setExpanded(expanded === i ? null : i)}>
                <div className="tm-member__photo">
                  <img src={member.img} alt={member.name} />
                </div>
                <div className="tm-member__info">
                  <h3>{member.name}</h3>
                  <p className="tm-member__title">{member.title}</p>
                </div>
                <svg className="tm-member__arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </div>
              <div className="tm-member__body">
                <div className="tm-member__content">
                  <p>{member.bio}</p>
                  <div className="tm-member__contact">
                    <a href={`tel:${member.phone.replace(/\D/g, "")}`}>{member.phone}</a>
                    <a href={`mailto:${member.email}`}>{member.email}</a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── TOGO STORY ─── */}
      <section className="tm-story">
        <div className="container">
          <h2>THE TOGO <span className="gradient-text">STORY</span></h2>
          <p>{togoStory}</p>
          <blockquote>{togoQuote}</blockquote>
        </div>
      </section>
    </div>
  );
}

export default Team;
