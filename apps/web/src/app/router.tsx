import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { AppLayout } from "../components/layout/AppLayout";
import { ApprovalsPage } from "../features/approvals/ApprovalsPage";
import { AuditLogsPage } from "../features/audit-logs/AuditLogsPage";
import { DashboardPage } from "../features/dashboard/DashboardPage";
import { IncidentsPage } from "../features/incidents/IncidentsPage";
import { IntegrationsPage } from "../features/integrations/IntegrationsPage";
import { InvestigationsPage } from "../features/investigations/InvestigationsPage";
import { RemediationsPage } from "../features/remediations/RemediationsPage";
import { SettingsPage } from "../features/settings/SettingsPage";

export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/incidents" element={<IncidentsPage />} />
          <Route path="/investigations" element={<InvestigationsPage />} />
          <Route path="/remediations" element={<RemediationsPage />} />
          <Route path="/approvals" element={<ApprovalsPage />} />
          <Route path="/integrations" element={<IntegrationsPage />} />
          <Route path="/audit-logs" element={<AuditLogsPage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
