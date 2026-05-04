import SectionHeader from "@/components/ui/SectionHeader";
import { testimonials } from "@/data/testimonials";
import styles from "./Testimonials.module.css";

export default function Testimonials() {
  return (
    <section className={`section section--white`} id="testimonials">
      <div className="container">
        <SectionHeader
          pill="Client Stories"
          title={
            <>
              Don&apos;t Take Our Word —{" "}
              <span className="grad-text">Take Theirs</span>
            </>
          }
          subtitle="Trusted by founders, CTOs, and product leaders across 18 countries."
        />

        <div className={styles.grid}>
          {testimonials.map((t, i) => (
            <article key={i} className={styles.card}>
              <div className={styles.quote} aria-hidden="true">&ldquo;</div>
              <p className={styles.text}>{t.text}</p>
              <div className={styles.stars} aria-label={`${t.stars} out of 5 stars`}>
                {"★".repeat(t.stars)}
              </div>
              <div className={styles.author}>
                <div
                  className={styles.avatar}
                  style={{ background: t.avatarBg }}
                  aria-hidden="true"
                >
                  {t.avatar}
                </div>
                <div className={styles.authorInfo}>
                  <span className={styles.name}>{t.name}</span>
                  <span className={styles.role}>{t.role}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
