import { CheckSquare } from "lucide-react";
import { Badge, Card, EmptyState, PageHeader, Table } from "../../components/ui";
import type { TableColumn } from "../../components/ui";
import layoutStyles from "../../styles/page-grid.module.css";

interface ApprovalRow {
  id: string;
  incidentId: string;
  proposedAction: string;
  riskLevel: string;
  requestedAt: string;
}

const COLUMNS: Array<TableColumn<ApprovalRow>> = [
  {
    key: "id",
    header: "Approval ID",
    render: (row) => <span className="mono">{row.id}</span>,
  },
  {
    key: "incidentId",
    header: "Incident",
    render: (row) => <span className="mono">{row.incidentId}</span>,
  },
  {
    key: "proposedAction",
    header: "Proposed Action",
    render: (row) => row.proposedAction,
  },
  {
    key: "riskLevel",
    header: "Risk Level",
    render: (row) => <Badge variant="neutral">{row.riskLevel}</Badge>,
  },
  {
    key: "requestedAt",
    header: "Requested At",
    render: (row) => <span className="mono">{row.requestedAt}</span>,
  },
];

export function ApprovalsPage() {
  const approvals: ApprovalRow[] = [];

  return (
    <div className={layoutStyles.stack}>
      <PageHeader
        title="Approvals"
        subtitle="Human-in-the-loop gate for production remediation workflows."
      />

      <Card
        title="Pending Remediation Approvals"
        description="Proposed actions awaiting operator review before Customer Agent execution."
        compact
      >
        <Table
          columns={COLUMNS}
          rows={approvals}
          getRowKey={(row) => row.id}
          emptyState={
            <EmptyState
              icon={<CheckSquare size={18} />}
              title="No pending approvals"
              description="When a verified remediation requires operator sign-off, its risk level and proposed action will appear here."
            />
          }
        />
      </Card>
    </div>
  );
}
