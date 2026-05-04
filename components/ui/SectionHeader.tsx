import React from "react";
import Pill from "./Pill";
import styles from "./SectionHeader.module.css";
import { SectionHeaderProps } from "@/types";

export default function SectionHeader({
  pill,
  title,
  subtitle,
}: SectionHeaderProps) {
  return (
    <div className={styles.wrapper}>
      {pill && (
        <div className={styles.pillWrap}>
          <Pill>{pill}</Pill>
        </div>
      )}
      <h2 className={styles.title}>{title}</h2>
      {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
    </div>
  );
}
