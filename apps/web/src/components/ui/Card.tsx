import type { ReactNode } from "react";
import { cn } from "../../lib/cn";
import styles from "./Card.module.css";

export interface CardProps {
  title?: string;
  description?: string;
  actions?: ReactNode;
  compact?: boolean;
  className?: string;
  children: ReactNode;
}

export function Card({
  title,
  description,
  actions,
  compact = false,
  className,
  children,
}: CardProps) {
  const hasHeader = Boolean(title || description || actions);

  return (
    <section className={cn(styles.card, className)}>
      {hasHeader && (
        <header className={styles.header}>
          <div className={styles.titleGroup}>
            {title && <h2 className={styles.title}>{title}</h2>}
            {description && <p className={styles.description}>{description}</p>}
          </div>
          {actions && <div>{actions}</div>}
        </header>
      )}
      <div className={compact ? styles.bodyCompact : styles.body}>{children}</div>
    </section>
  );
}
