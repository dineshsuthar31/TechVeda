import React from "react";
import styles from "./Pill.module.css";
import { PillProps } from "@/types";

export default function Pill({ children }: PillProps) {
  return <span className={styles.pill}>{children}</span>;
}
