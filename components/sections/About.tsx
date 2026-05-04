import Pill from "@/components/ui/Pill";
import styles from "./About.module.css";

const ICONS = ["💡", "⚡", "🎯", "🌐", "🤝", "🚀", "🔒", "📊", "🎨"];

const STATS = [
  { num: "45+", label: "Expert Engineers" },
  { num: "6+",  label: "Years in Business" },
  { num: "18",  label: "Countries Served" },
];

export default function About() {
  return (
    <section className={`section section--bg ${styles.section}`} id="about">
      <div className="container">
        <div className={styles.grid}>
          {/* Visual */}
          <div className={styles.visual} aria-hidden="true">
            <div className={styles.iconGrid}>
              {ICONS.map((icon, i) => (
                <div key={i} className={styles.iconCell}>
                  {icon}
                </div>
              ))}
            </div>
          </div>

          {/* Content */}
          <div className={styles.content}>
            <div className={styles.pillWrap}>
              <Pill>About TechVeda Solutions</Pill>
            </div>
            <h2 className={styles.title}>
              Built by Engineers,
              <br />
              <span className="grad-text">Driven by Results</span>
            </h2>
            <p className={styles.body}>
              Founded in 2019 in Ahmedabad — India&apos;s fastest-growing tech hub
              — TechVeda Solutions is a premium software development studio working
              with startups, scale-ups, and enterprises across USA, UK, UAE, and
              Australia.
            </p>
            <p className={styles.body}>
              We&apos;re not just code factories. We&apos;re strategic technology partners
              who understand product thinking, market dynamics, and user behaviour.
              Every line of code is aimed at measurable impact for your business.
            </p>
            <p className={styles.body}>
              Our cross-functional team of 45+ engineers, designers, and AI
              researchers brings Silicon Valley standards to every engagement —
              at a fraction of the cost.
            </p>

            {/* Stats */}
            <div className={styles.stats}>
              {STATS.map(({ num, label }) => (
                <div key={label} className={styles.statCard}>
                  <span className={`${styles.statNum} grad-text`}>{num}</span>
                  <span className={styles.statLabel}>{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
