import { FileText } from "lucide-react";
import { Badge, Card, EmptyState, PageHeader, Table } from "../../components/ui";
import type { TableColumn } from "../../components/ui";
import layoutStyles from "../../styles/page-grid.module.css";

interface AuditEventRow {
  id: string;
  actor: string;
  action: string;
  target: string;
  outcome: string;
  timestamp: string;
}

const COLUMNS: Array<TableColumn<AuditEventRow>> = [
  {
    key: "id",
    header: "Event ID",
    render: (row) => <span className="mono">{row.id}</span>,
  },
  {
    key: "actor",
    header: "Actor",
    render: (row) => row.actor,
  },
  {
    key: "action",
    header: "Action",
    render: (row) => row.action,
  },
  {
    key: "target",
    header: "Resource",
    render: (row) => <span className="mono">{row.target}</span>,
  },
  {
    key: "outcome",
    header: "Outcome",
    render: (row) => <Badge variant="neutral">{row.outcome}</Badge>,
  },
  {
    key: "timestamp",
    header: "Timestamp",
    render: (row) => <span className="mono">{row.timestamp}</span>,
  },
];

export function AuditLogsPage() {
  const events: AuditEventRow[] = [];

  return (
    <div className={layoutStyles.stack}>
      <PageHeader
        title="Audit Logs"
        subtitle="Immutable record of investigation queries, approval decisions, and agent executions."
      />

      <Card compact>
        <Table
          columns={COLUMNS}
          rows={events}
          getRowKey={(row) => row.id}
          emptyState={
            <EmptyState
              icon={<FileText size={18} />}
              title="No audit events recorded"
              description="Audit events from the Control Plane API and Customer Agent will appear here once active."
            />
          }
        />
      </Card>
    </div>
  );
}
