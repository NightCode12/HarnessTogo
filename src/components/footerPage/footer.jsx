import { Link } from "react-router-dom";
import "../../assets/style/footer.css";
import togoLogo from "../../assets/image/togo.webp";

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <Link to="/" className="footer__brand" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
          <img src={togoLogo} alt="TOGO" />
          <div>
            <h3>TOGO RESOURCE GROUP</h3>
            <p className="footer__muted">Smarter execution, delivered.</p>
          </div>
        </Link>
        <div className="footer__links">
          <div className="footer__col">
            <h4>Location</h4>
            <p>PO Box 462</p>
            <p>Swedesboro, NJ 08085</p>
          </div>
          <div className="footer__col">
            <h4>Contact</h4>
            <p><a href="tel:6094335382">(609) 433-5382</a></p>
            <p><a href="mailto:contactus@harnesstogo.com">contactus@harnesstogo.com</a></p>
          </div>
        </div>
      </div>
      <div className="container footer__bottom">
        <p>&copy; {new Date().getFullYear()} Togo Resource Group &middot; Privacy Policy &middot; All Rights Reserved</p>
      </div>
    </footer>
  );
}

export default Footer;
