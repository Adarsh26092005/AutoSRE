import type { LucideIcon } from "lucide-react";
import {
  Activity,
  AlertTriangle,
  CheckSquare,
  FileText,
  GitPullRequest,
  Plug,
  Search,
  Settings,
} from "lucide-react";

export interface NavItem {
  label: string;
  path: string;
  icon: LucideIcon;
  section: "operations" | "governance";
}

export const NAV_ITEMS: NavItem[] = [
  {
    label: "Dashboard",
    path: "/dashboard",
    icon: Activity,
    section: "operations",
  },
  {
    label: "Incidents",
    path: "/incidents",
    icon: AlertTriangle,
    section: "operations",
  },
  {
    label: "Investigations",
    path: "/investigations",
    icon: Search,
    section: "operations",
  },
  {
    label: "Remediations",
    path: "/remediations",
    icon: GitPullRequest,
    section: "operations",
  },
  {
    label: "Approvals",
    path: "/approvals",
    icon: CheckSquare,
    section: "operations",
  },
  {
    label: "Integrations",
    path: "/integrations",
    icon: Plug,
    section: "governance",
  },
  {
    label: "Audit Logs",
    path: "/audit-logs",
    icon: FileText,
    section: "governance",
  },
  {
    label: "Settings",
    path: "/settings",
    icon: Settings,
    section: "governance",
  },
];
