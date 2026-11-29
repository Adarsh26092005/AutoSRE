import { Badge, Button, Card, Input, PageHeader } from "../../components/ui";
import layoutStyles from "../../styles/page-grid.module.css";

export function SettingsPage() {
  return (
    <div className={layoutStyles.stack}>
      <PageHeader
        title="Settings"
        subtitle="Workspace configuration structure for organization, profile, security, and integrations."
      />

      <div className={layoutStyles.grid2}>
        <Card
          title="Organization Settings"
          description="Tenant identity and operational defaults"
          actions={<Badge variant="neutral">Read-Only</Badge>}
        >
          <div className={layoutStyles.settingsFieldGrid}>
            <Input id="org-name" label="Organization Name" placeholder="Not configured" disabled />
            <Input id="org-slug" label="Tenant Slug" placeholder="Not configured" disabled />
          </div>
          <p className={layoutStyles.notice}>
            Organization settings will be persisted via the Control Plane API in a later phase.
          </p>
        </Card>

        <Card
          title="User Profile"
          description="Authenticated operator identity"
          actions={<Badge variant="neutral">Not Authenticated</Badge>}
        >
          <div className={layoutStyles.settingsFieldGrid}>
            <Input
              id="user-name"
              label="Display Name"
              placeholder="Authentication not configured"
              disabled
            />
            <Input
              id="user-email"
              label="Email Address"
              placeholder="Authentication not configured"
              disabled
            />
          </div>
          <p className={layoutStyles.notice}>
            Authentication and user session management are not enabled in Phase 2.
          </p>
        </Card>

        <Card
          title="Security Settings"
          description="Approval policies, mTLS, and data redaction"
          actions={<Badge variant="neutral">Policy Default</Badge>}
        >
          <div className={layoutStyles.settingsFieldGrid}>
            <Input
              id="approval-policy"
              label="Remediation Approval Mode"
              placeholder="Human approval required"
              disabled
            />
            <Input
              id="redaction-policy"
              label="Telemetry PII Redaction"
              placeholder="Configured in Control Plane"
              disabled
            />
          </div>
        </Card>

        <Card
          title="Integration Settings"
          description="Control Plane endpoint and webhook configuration"
          actions={<Badge variant="neutral">NOT CONNECTED</Badge>}
        >
          <div className={layoutStyles.settingsFieldGrid}>
            <Input
              id="api-endpoint"
              label="Control Plane API URL"
              placeholder="http://localhost:4000"
              disabled
            />
            <Input
              id="agent-gateway"
              label="Agent Gateway Status"
              placeholder="Disconnected"
              disabled
            />
          </div>
          <div style={{ marginTop: "16px" }}>
            <Button variant="secondary" size="sm" disabled>
              Save Changes
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
