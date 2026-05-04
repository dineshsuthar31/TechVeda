import SectionHeader from "@/components/ui/SectionHeader";
import { services } from "@/data/services";
import styles from "./Services.module.css";

export default function Services() {
  return (
    <section className={`section section--white`} id="services">
      <div className="container">
        <SectionHeader
          pill="What We Build"
          title={
            <>
              Services Built for{" "}
              <span className="grad-text">Every Stage of Growth</span>
            </>
          }
          subtitle="From pre-seed MVP to Series B scale — we have the full-stack capability to take you there."
        />

        <div className={styles.grid}>
          {services.map((service) => (
            <article key={service.title} className={styles.card}>
              <div className={styles.icon} aria-hidden="true">
                {service.icon}
              </div>
              <h3 className={styles.cardTitle}>{service.title}</h3>
              <p className={styles.cardDesc}>{service.desc}</p>
              <div className={styles.tags}>
                {service.tags.map((tag) => (
                  <span key={tag} className={styles.tag}>
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
