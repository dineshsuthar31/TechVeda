import Pill from "@/components/ui/Pill";
import Button from "@/components/ui/Button";
import styles from "./Hero.module.css";

interface HeroProps {
  onCTA: () => void;
}

const STATS = [
  { num: "80+",  label: "Clients Worldwide" },
  { num: "$12M+", label: "Revenue Generated" },
  { num: "94%",  label: "Client Retention" },
  { num: "4.9★", label: "Average Rating" },
];

export default function Hero({ onCTA }: HeroProps) {
  const scrollToPortfolio = () =>
    document.getElementById("portfolio")?.scrollIntoView({ behavior: "smooth" });

  return (
    <section className={styles.hero} id="hero" aria-label="Hero">
      {/* Blob backgrounds */}
      <div className={styles.blob1} aria-hidden="true" />
      <div className={styles.blob2} aria-hidden="true" />
      <div className={styles.blob3} aria-hidden="true" />

      {/* Floating badges */}
      <div className={styles.floatLeft} aria-hidden="true">
        <span className={styles.dot} />
        <span>Available for new projects</span>
      </div>
      <div className={styles.floatRight} aria-hidden="true">
        <span>🌍</span>
        <span>80+ global clients</span>
      </div>
      <div className={styles.floatBottom} aria-hidden="true">
        <span>⚡</span>
        <span>MVP in 4–8 weeks</span>
      </div>

      <div className="container">
        <div className={styles.content}>
          <div className={styles.pillWrap}>
            <Pill>🇮🇳 Ahmedabad, India · Serving Globally</Pill>
          </div>

          <h1 className={styles.title}>
            We Engineer{" "}
            <span className="grad-text">Software That</span>
            <br />
            Scales Your Business
          </h1>

          <p className={styles.subtitle}>
            Full-stack development, AI/ML integration, and SaaS product design
            — crafted by an elite team in India, built for clients worldwide.
            From MVP to enterprise, we ship with precision.
          </p>

          <div className={styles.actions}>
            <Button variant="primary" size="lg" onClick={onCTA}>
              🚀 Get Free Consultation
            </Button>
            <Button variant="ghost" size="lg" onClick={scrollToPortfolio}>
              View Our Work ↓
            </Button>
          </div>

          {/* Trust stats */}
          <div className={styles.trust}>
            <p className={styles.trustLabel}>
              Trusted by founders &amp; CTOs in 18 countries
            </p>
            <div className={styles.stats}>
              {STATS.map((stat, i) => (
                <div key={stat.num} className={styles.statRow}>
                  <div className={styles.stat}>
                    <span className={`${styles.statNum} grad-text`}>
                      {stat.num}
                    </span>
                    <span className={styles.statLabel}>{stat.label}</span>
                  </div>
                  {i < STATS.length - 1 && (
                    <div className={styles.divider} aria-hidden="true" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
