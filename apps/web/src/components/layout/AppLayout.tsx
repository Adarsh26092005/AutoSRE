import { useState } from "react";
import { ChevronRight, Menu } from "lucide-react";
import { Outlet, useLocation } from "react-router-dom";
import { Badge } from "../ui";
import { NAV_ITEMS } from "./navigation";
import { Sidebar } from "./Sidebar";
import styles from "./AppLayout.module.css";

export function AppLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const activeNav = NAV_ITEMS.find((item) => location.pathname.startsWith(item.path));
  const currentTitle = activeNav?.label ?? "Dashboard";

  return (
    <div className={styles.shell}>
      <div className={styles.desktopSidebar}>
        <Sidebar />
      </div>

      {mobileOpen && (
        <>
          <div
            className={styles.mobileBackdrop}
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <div className={styles.mobileDrawer}>
            <Sidebar
              onNavigate={() => setMobileOpen(false)}
              onCloseMobile={() => setMobileOpen(false)}
            />
          </div>
        </>
      )}

      <div className={styles.mainColumn}>
        <header className={styles.topbar}>
          <div className={styles.topbarLeft}>
            <button
              type="button"
              className={styles.menuButton}
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
            >
              <Menu size={18} />
            </button>

            <nav className={styles.breadcrumb} aria-label="Breadcrumb">
              <span>AutoSRE</span>
              <ChevronRight size={14} />
              <span className={styles.breadcrumbCurrent}>{currentTitle}</span>
            </nav>
          </div>

          <div className={styles.topbarRight}>
            <Badge variant="neutral">Control Plane: Not Connected</Badge>
          </div>
        </header>

        <main className={styles.content}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}
