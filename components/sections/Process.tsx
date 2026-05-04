import SectionHeader from "@/components/ui/SectionHeader";
import { processSteps } from "@/data/process";
import styles from "./Process.module.css";

export default function Process() {
  return (
    <section className={`section section--bg`} id="process">
      <div className="container">
        <SectionHeader
          pill="How We Work"
          title={
            <>
              From Idea to Launch —{" "}
              <span className="grad-text">Our Proven Process</span>
            </>
          }
          subtitle="Clarity at every step. No surprises, no scope creep, no delays."
        />

        <div className={styles.steps}>
          {processSteps.map((step, index) => (
            <div key={step.num} className={styles.step}>
              <div className={styles.numWrap}>
                <div className={styles.num}>{step.num}</div>
                {/* connector line — rendered between steps */}
                {index < processSteps.length - 1 && (
                  <div className={styles.connector} aria-hidden="true" />
                )}
              </div>
              <h3 className={styles.stepTitle}>{step.title}</h3>
              <p className={styles.stepDesc}>{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
