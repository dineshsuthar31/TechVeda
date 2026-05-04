"use client";

import { useEffect, useState, useCallback } from "react";
import Loader from "@/components/ui/Loader";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import Portfolio from "@/components/sections/Portfolio";
import WhyUs from "@/components/sections/WhyUs";
import Process from "@/components/sections/Process";
import Testimonials from "@/components/sections/Testimonials";
import TechStack from "@/components/sections/TechStack";
import Contact from "@/components/sections/Contact";

export default function HomePage() {
  const [loaded, setLoaded] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  const scrollToContact = useCallback(() => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  }, []);

  return (
    <>
      <Loader done={loaded} />
      <Navbar
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
        onCTA={scrollToContact}
      />
      <main>
        <Hero onCTA={scrollToContact} />
        <About />
        <Services />
        <Portfolio />
        <WhyUs />
        <Process />
        <Testimonials />
        <TechStack />
        <Contact />
      </main>
      <Footer onCTA={scrollToContact} />
    </>
  );
}
