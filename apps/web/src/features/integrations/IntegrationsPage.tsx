import { Activity, GitBranch, Server } from "lucide-react";
import { Badge, Button, Card, PageHeader } from "../../components/ui";
import layoutStyles from "../../styles/page-grid.module.css";

interface IntegrationProvider {
  id: string;
  name: string;
  category: string;
  description: string;
  icon: typeof GitBranch;
}

const PROVIDERS: IntegrationProvider[] = [
  {
    id: "github",
    name: "GitHub",
    category: "Source Control",
    description: "Repository access for code context retrieval and verified fix pull requests.",
    icon: GitBranch,
  },
  {
    id: "monitoring",
    name: "Monitoring & Alerting",
    category: "Monitoring Provider",
    description: "Inbound alert webhooks and incident severity synchronization.",
    icon: Activity,
  },
  {
    id: "telemetry",
    name: "Telemetry & Cluster Agent",
    category: "Telemetry Provider",
    description:
      "Outbound-only Customer Agent tunnel for Kubernetes, logs, and Prometheus metrics.",
    icon: Server,
  },
];

export function IntegrationsPage() {
  return (
    <div className={layoutStyles.stack}>
      <PageHeader
        title="Integrations"
        subtitle="External providers and Customer Agent connections managed through the Control Plane."
      />

      <div className={layoutStyles.grid3}>
        {PROVIDERS.map((provider) => {
          const Icon = provider.icon;
          return (
            <Card
              key={provider.id}
              title={provider.name}
              description={provider.category}
              actions={<Badge variant="neutral">NOT CONNECTED</Badge>}
            >
              <div className={layoutStyles.integrationCardBody}>
                <div className={layoutStyles.integrationMeta}>
                  <Icon size={18} />
                  <span className="mono">{provider.id}</span>
                </div>
                <p className={layoutStyles.integrationDesc}>{provider.description}</p>
                <div>
                  <Button variant="secondary" size="sm" disabled>
                    Configure in Control Plane
                  </Button>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
