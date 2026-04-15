import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { useTheme } from "../../context/ThemeContext";
import "../../assets/style/header.css";
import togoLogo from "../../assets/image/togo.webp";

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const dropdownRef = useRef(null);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
  }, [menuOpen]);

  useEffect(() => {
    const onClickOutside = (e) => {
      if (aboutOpen && dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setAboutOpen(false);
      }
    };
    document.addEventListener("click", onClickOutside);
    return () => document.removeEventListener("click", onClickOutside);
  }, [aboutOpen]);

  return (
    <nav className={`nav ${scrolled ? "nav--solid" : ""}`}>
      <div className="nav__inner">
        <Link to="/" className="nav__brand" onClick={() => { setMenuOpen(false); window.scrollTo({ top: 0, behavior: "smooth" }); }}>
          <img src={togoLogo} alt="TOGO" className="nav__logo-img" />
        </Link>

        <button
          className={`nav__burger ${menuOpen ? "open" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          <span />
          <span />
          <span />
        </button>

        <div className={`nav__menu ${menuOpen ? "nav__menu--open" : ""}`}>
          <Link to="/learn-more" onClick={() => setMenuOpen(false)}>Learn More</Link>

          <div
            className={`nav__dropdown ${aboutOpen ? "nav__dropdown--open" : ""}`}
            ref={dropdownRef}
          >
            <button
              className="nav__dropdown-trigger"
              onClick={() => setAboutOpen(!aboutOpen)}
            >
              About
              <svg className="nav__chevron" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 4.5L6 7.5L9 4.5" />
              </svg>
            </button>
            <div className="nav__dropdown-menu">
              <Link to="/team" onClick={() => { setMenuOpen(false); setAboutOpen(false); }}>Team</Link>
              <Link to="/stories" onClick={() => { setMenuOpen(false); setAboutOpen(false); }}>Stories</Link>
              <Link to="/community" onClick={() => { setMenuOpen(false); setAboutOpen(false); }}>Community</Link>
            </div>
          </div>

          <Link to="/resources" onClick={() => setMenuOpen(false)}>Resources</Link>
          <Link to="/join-the-pack" onClick={() => setMenuOpen(false)}>Join The Pack</Link>
          <Link to="/contact" onClick={() => setMenuOpen(false)}>Contact Us</Link>

          <button
            className="nav__theme-toggle"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          >
            {theme === "dark" ? (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            )}
          </button>

          <Link className="nav__cta" to="/build" onClick={() => setMenuOpen(false)}>CREATE A CUSTOM SOLUTION</Link>
        </div>
      </div>
    </nav>
  );
}

export default Header;
