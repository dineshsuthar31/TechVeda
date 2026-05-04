"use client";

import { useState, useEffect } from "react";
import Button from "@/components/ui/Button";
import styles from "./Navbar.module.css";

const NAV_LINKS = ["About", "Services", "Portfolio", "Tech Stack", "Contact"];

interface NavbarProps {
  menuOpen: boolean;
  setMenuOpen: (open: boolean) => void;
  onCTA: () => void;
}

export default function Navbar({ menuOpen, setMenuOpen, onCTA }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    document
      .getElementById(id.toLowerCase().replace(" ", "-"))
      ?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <>
      <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ""}`}>
        <div className="container">
          <div className={styles.inner}>
            {/* Logo */}
            <a href="#" className={styles.logo} aria-label="TechVeda Solutions">
              TechVeda<span className={styles.logoDot}>.</span>
            </a>

            {/* Desktop links */}
            <ul className={styles.links}>
              {NAV_LINKS.map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase().replace(" ", "-")}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(link);
                    }}
                    className={styles.link}
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>

            {/* Desktop CTA */}
            <div className={styles.desktopCta}>
              <Button variant="primary" size="sm" onClick={onCTA}>
                Get Free Consultation
              </Button>
            </div>

            {/* Hamburger */}
            <button
              className={`${styles.hamburger} ${menuOpen ? styles.open : ""}`}
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        className={`${styles.mobileMenu} ${menuOpen ? styles.mobileOpen : ""}`}
        aria-hidden={!menuOpen}
      >
        {NAV_LINKS.map((link) => (
          <a
            key={link}
            href={`#${link.toLowerCase().replace(" ", "-")}`}
            className={styles.mobileLink}
            onClick={(e) => {
              e.preventDefault();
              scrollTo(link);
            }}
          >
            {link}
          </a>
        ))}
        <Button variant="primary" size="md" onClick={onCTA}>
          Get Free Consultation
        </Button>
      </div>
    </>
  );
}
