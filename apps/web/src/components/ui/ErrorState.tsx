import type { ReactNode } from "react";
import { AlertCircle } from "lucide-react";
import styles from "./StateFeedback.module.css";

export interface ErrorStateProps {
  title?: string;
  message: string;
  action?: ReactNode;
}

export function ErrorState({ title = "Unable to load data", message, action }: ErrorStateProps) {
  return (
    <div className={styles.box} role="alert">
      <div className={styles.errorIcon}>
        <AlertCircle size={18} />
      </div>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.message}>{message}</p>
      {action && <div className={styles.action}>{action}</div>}
    </div>
  );
}
