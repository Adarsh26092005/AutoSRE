import { GitPullRequest } from "lucide-react";
import { Badge, Card, EmptyState, PageHeader, Table } from "../../components/ui";
import type { TableColumn } from "../../components/ui";
import layoutStyles from "../../styles/page-grid.module.css";

interface RemediationRow {
  id: string;
  incidentId: string;
  summary: string;
  validationStatus: string;
  pullRequestStatus: string;
}

const COLUMNS: Array<TableColumn<RemediationRow>> = [
  {
    key: "id",
    header: "Remediation ID",
    render: (row) => <span className="mono">{row.id}</span>,
  },
  {
    key: "incidentId",
    header: "Incident",
    render: (row) => <span className="mono">{row.incidentId}</span>,
  },
  {
    key: "summary",
    header: "Proposed Patch / Action",
    render: (row) => row.summary,
  },
  {
    key: "validationStatus",
    header: "Sandbox Validation",
    render: (row) => <Badge variant="neutral">{row.validationStatus}</Badge>,
  },
  {
    key: "pullRequestStatus",
    header: "Pull Request Status",
    render: (row) => <Badge variant="neutral">{row.pullRequestStatus}</Badge>,
  },
];

export function RemediationsPage() {
  const remediations: RemediationRow[] = [];

  return (
    <div className={layoutStyles.stack}>
      <PageHeader
        title="Remediations"
        subtitle="Repair plans, isolated sandbox verification results, and pull request status."
      />

      <Card compact>
        <Table
          columns={COLUMNS}
          rows={remediations}
          getRowKey={(row) => row.id}
          emptyState={
            <EmptyState
              icon={<GitPullRequest size={18} />}
              title="No remediation patches generated"
              description="Verified patches from the Sandbox Controller and linked GitHub pull requests will be tracked here."
            />
          }
        />
      </Card>
    </div>
  );
}
