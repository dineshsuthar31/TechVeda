import SectionHeader from "@/components/ui/SectionHeader";
import { techStack } from "@/data/techstack";
import styles from "./TechStack.module.css";

export default function TechStack() {
  return (
    <section className={`section section--bg`} id="tech-stack">
      <div className="container">
        <SectionHeader
          pill="Our Arsenal"
          title={
            <>
              Technology Stack We{" "}
              <span className="grad-text">Master Every Day</span>
            </>
          }
          subtitle="Cutting-edge tools, battle-tested in production at scale."
        />

        <div className={styles.rows}>
          {techStack.map((row, rowIndex) => (
            <div key={rowIndex} className={styles.row}>
              {row.map((tech) => (
                <div key={tech.label} className={styles.chip}>
                  <span className={styles.emoji} aria-hidden="true">
                    {tech.emoji}
                  </span>
                  <span>{tech.label}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
