import { ReactNode } from "react";
import styles from "../styles/certificate.module.css";

type CertificateRowProps = {
  icon: ReactNode;
  label: string;
  subLabel: string;
  value: ReactNode;
};

export function CertificateRow({ icon, label, subLabel, value }: CertificateRowProps) {
  return (
    <div className={styles.row}>
      <div className={styles.icon} aria-hidden="true">
        {icon}
      </div>
      <div className={styles.labelGroup}>
        <span className={styles.label}>{label}</span>
        <span className={styles.subLabel}>{subLabel}</span>
      </div>
      <div className={styles.value}>{value}</div>
    </div>
  );
}
