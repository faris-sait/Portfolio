import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { navLinks, personalInfo } from "../../data/content";
import "./Navbar.css";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      className={`navbar ${scrolled ? "navbar--scrolled" : ""}`}
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
    >
      <a href="#" className="navbar__logo">
        <svg width="42" height="48" viewBox="0 0 80 90" fill="none">
          <path
            d="M40 2L76 23.5V66.5L40 88L4 66.5V23.5L40 2Z"
            stroke="var(--accent)"
            strokeWidth="3"
            fill="none"
          />
          <text
            x="40"
            y="52"
            textAnchor="middle"
            fill="var(--accent)"
            fontFamily="'Fira Code', monospace"
            fontSize="22"
            fontWeight="600"
          >
            {personalInfo.initials}
          </text>
        </svg>
      </a>

      <div className="navbar__links">
        {navLinks.map((link, i) => (
          <motion.a
            key={link.label}
            href={link.href}
            className="navbar__link"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + i * 0.1 }}
          >
            <span className="navbar__link-num">{link.number}.</span>{" "}
            {link.label}
          </motion.a>
        ))}
      </div>

      <button
        className={`navbar__hamburger ${menuOpen ? "open" : ""}`}
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
      >
        <span />
        <span />
        <span />
      </button>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="navbar__mobile-menu"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.3 }}
          >
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="navbar__mobile-link"
                onClick={() => setMenuOpen(false)}
              >
                <span className="navbar__link-num">{link.number}.</span>{" "}
                {link.label}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
