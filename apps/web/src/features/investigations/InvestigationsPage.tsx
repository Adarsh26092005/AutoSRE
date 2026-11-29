import { Search } from "lucide-react";
import { Badge, Card, EmptyState, PageHeader, Table } from "../../components/ui";
import type { TableColumn } from "../../components/ui";
import layoutStyles from "../../styles/page-grid.module.css";

interface InvestigationRow {
  id: string;
  incidentId: string;
  status: string;
  hypothesis: string;
  startedAt: string;
}

const COLUMNS: Array<TableColumn<InvestigationRow>> = [
  {
    key: "id",
    header: "Investigation ID",
    render: (row) => <span className="mono">{row.id}</span>,
  },
  {
    key: "incidentId",
    header: "Related Incident",
    render: (row) => <span className="mono">{row.incidentId}</span>,
  },
  {
    key: "status",
    header: "Status",
    render: (row) => <Badge variant="neutral">{row.status}</Badge>,
  },
  {
    key: "hypothesis",
    header: "Root-Cause Summary",
    render: (row) => row.hypothesis,
  },
  {
    key: "startedAt",
    header: "Started At",
    render: (row) => <span className="mono">{row.startedAt}</span>,
  },
];

export function InvestigationsPage() {
  const investigations: InvestigationRow[] = [];

  return (
    <div className={layoutStyles.stack}>
      <PageHeader
        title="Investigations"
        subtitle="Autonomous root-cause analysis runs coordinated between Temporal and the AI Service."
      />

      <Card compact>
        <Table
          columns={COLUMNS}
          rows={investigations}
          getRowKey={(row) => row.id}
          emptyState={
            <EmptyState
              icon={<Search size={18} />}
              title="No investigations found"
              description="When an incident triggers an AI investigation workflow, its correlation status and linked incident will appear here."
            />
          }
        />
      </Card>
    </div>
  );
}
