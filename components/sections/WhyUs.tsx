import SectionHeader from "@/components/ui/SectionHeader";
import { whyUsItems } from "@/data/whyus";
import styles from "./WhyUs.module.css";

export default function WhyUs() {
  return (
    <section className={`section section--white`} id="why-us">
      <div className="container">
        <SectionHeader
          pill="Our Edge"
          title={
            <>
              Why 80+ Global Clients{" "}
              <span className="grad-text">Choose TechVeda</span>
            </>
          }
          subtitle="We're not the cheapest. We're the best investment you'll make for your product this year."
        />

        <div className={styles.grid}>
          {whyUsItems.map((item) => (
            <div key={item.title} className={styles.card}>
              <div className={styles.iconWrap} aria-hidden="true">
                {item.icon}
              </div>
              <h3 className={styles.cardTitle}>{item.title}</h3>
              <p className={styles.cardDesc}>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
