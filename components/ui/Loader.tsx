import styles from "./Loader.module.css";

interface LoaderProps {
  done: boolean;
}

export default function Loader({ done }: LoaderProps) {
  return (
    <div className={`${styles.overlay} ${done ? styles.hidden : ""}`}>
      <div className={styles.logo}>TechVeda Solutions</div>
      <div className={styles.bar}>
        <div className={styles.fill} />
      </div>
      <p className={styles.sub}>Crafting your experience…</p>
    </div>
  );
}
