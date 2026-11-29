import { Activity, AlertTriangle, CheckCircle2, Clock } from "lucide-react";
import { Link } from "react-router-dom";
import { Badge, Button, Card, EmptyState, PageHeader } from "../../components/ui";
import layoutStyles from "../../styles/page-grid.module.css";

export function DashboardPage() {
  return (
    <div className={layoutStyles.stack}>
      <PageHeader
        title="Operations Dashboard"
        subtitle="System overview for autonomous incident investigation and verified recovery."
        actions={
          <Link to="/integrations">
            <Button variant="secondary" size="sm">
              Configure Integrations
            </Button>
          </Link>
        }
      />

      <div className={layoutStyles.grid4}>
        <Card>
          <div className={layoutStyles.metricLabel}>Active Incidents</div>
          <div className={layoutStyles.metricValue}>0</div>
          <div className={layoutStyles.metricHint}>Awaiting control-plane connection</div>
        </Card>
        <Card>
          <div className={layoutStyles.metricLabel}>Open Investigations</div>
          <div className={layoutStyles.metricValue}>0</div>
          <div className={layoutStyles.metricHint}>AI service not connected</div>
        </Card>
        <Card>
          <div className={layoutStyles.metricLabel}>Pending Approvals</div>
          <div className={layoutStyles.metricValue}>0</div>
          <div className={layoutStyles.metricHint}>No remediations queued</div>
        </Card>
        <Card>
          <div className={layoutStyles.metricLabel}>Customer Agents</div>
          <div className={layoutStyles.metricValue}>0</div>
          <div className={layoutStyles.metricHint}>No clusters enrolled</div>
        </Card>
      </div>

      <div className={layoutStyles.grid2}>
        <Card
          title="Incident Overview"
          description="Live incident intake and Temporal workflow state"
          actions={<Badge variant="neutral">No Data</Badge>}
        >
          <EmptyState
            icon={<AlertTriangle size={18} />}
            title="No incident data available"
            description="Connect the Control Plane API and webhook integrations to begin ingesting production incidents."
          />
        </Card>

        <Card
          title="Service Health"
          description="Monitored customer services and sandbox verification status"
          actions={<Badge variant="neutral">Not Connected</Badge>}
        >
          <EmptyState
            icon={<CheckCircle2 size={18} />}
            title="No monitored services"
            description="Deploy @autosre/customer-agent in a cluster and link a telemetry provider to view service health."
          />
        </Card>
      </div>

      <Card
        title="Recent Activity"
        description="Chronological log of investigations, sandbox runs, and approval events"
        actions={
          <Badge variant="neutral">
            <Activity size={12} />
            Idle
          </Badge>
        }
      >
        <EmptyState
          icon={<Clock size={18} />}
          title="No recent activity recorded"
          description="Operational events will appear here once incident workflows are active."
        />
      </Card>
    </div>
  );
}
