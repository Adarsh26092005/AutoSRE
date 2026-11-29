import { ShieldCheck, X } from "lucide-react";
import { NavLink } from "react-router-dom";
import { cn } from "../../lib/cn";
import { NAV_ITEMS } from "./navigation";
import styles from "./Sidebar.module.css";

export interface SidebarProps {
  onNavigate?: () => void;
  onCloseMobile?: () => void;
}

export function Sidebar({ onNavigate, onCloseMobile }: SidebarProps) {
  const operationsItems = NAV_ITEMS.filter((item) => item.section === "operations");
  const governanceItems = NAV_ITEMS.filter((item) => item.section === "governance");

  return (
    <aside className={styles.sidebar} aria-label="Primary navigation">
      <div className={styles.brand}>
        <NavLink to="/dashboard" className={styles.brandLink} onClick={onNavigate}>
          <span className={styles.brandMark}>
            <ShieldCheck size={16} />
          </span>
          <span className={styles.brandText}>
            <span className={styles.brandName}>AutoSRE</span>
            <span className={styles.brandSub}>Incident Control</span>
          </span>
        </NavLink>
        {onCloseMobile && (
          <button
            type="button"
            className={styles.closeButton}
            onClick={onCloseMobile}
            aria-label="Close navigation menu"
          >
            <X size={18} />
          </button>
        )}
      </div>

      <nav className={styles.nav}>
        <div className={styles.section}>
          <div className={styles.sectionTitle}>Operations</div>
          {operationsItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={onNavigate}
                className={({ isActive }) => cn(styles.navLink, isActive && styles.navLinkActive)}
              >
                <Icon size={16} />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </div>

        <div className={styles.section}>
          <div className={styles.sectionTitle}>Governance</div>
          {governanceItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={onNavigate}
                className={({ isActive }) => cn(styles.navLink, isActive && styles.navLinkActive)}
              >
                <Icon size={16} />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </div>
      </nav>

      <div className={styles.footer}>
        <span className={styles.footerLabel}>Control Plane Console</span>
        <span>Phase 2 — UI Foundation</span>
      </div>
    </aside>
  );
}
