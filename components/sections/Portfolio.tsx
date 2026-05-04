import SectionHeader from "@/components/ui/SectionHeader";
import { projects } from "@/data/portfolio";
import styles from "./Portfolio.module.css";

export default function Portfolio() {
  return (
    <section className={`section section--bg`} id="portfolio">
      <div className="container">
        <SectionHeader
          pill="Our Work"
          title={
            <>
              Products We&apos;ve{" "}
              <span className="grad-text">Shipped &amp; Scaled</span>
            </>
          }
          subtitle="Real projects, real impact. A selection of products we've taken from idea to market."
        />

        <div className={styles.grid}>
          {projects.map((project) => (
            <article key={project.title} className={styles.card}>
              {/* Thumbnail */}
              <div
                className={styles.thumb}
                style={{ background: project.bg }}
                aria-hidden="true"
              >
                <span className={styles.emoji}>{project.emoji}</span>
                <div className={styles.overlay}>
                  <div className={styles.arrow}>→</div>
                </div>
              </div>

              {/* Body */}
              <div className={styles.body}>
                <h3 className={styles.cardTitle}>{project.title}</h3>
                <p className={styles.cardDesc}>{project.desc}</p>
                <span
                  className={styles.chip}
                  style={{
                    color: project.chipColor,
                    background: project.chipBg,
                    borderColor: project.chipColor + "55",
                  }}
                >
                  {project.chip}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
