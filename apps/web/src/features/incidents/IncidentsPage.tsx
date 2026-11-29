import { useState } from "react";
import { AlertTriangle, Search } from "lucide-react";
import { Badge, Card, EmptyState, Input, PageHeader, Table } from "../../components/ui";
import type { TableColumn } from "../../components/ui";
import layoutStyles from "../../styles/page-grid.module.css";

interface IncidentRow {
  id: string;
  title: string;
  severity: string;
  status: string;
  service: string;
  timestamp: string;
}

const COLUMNS: Array<TableColumn<IncidentRow>> = [
  {
    key: "id",
    header: "Incident",
    render: (row) => <span className="mono">{row.id}</span>,
  },
  {
    key: "title",
    header: "Summary",
    render: (row) => row.title,
  },
  {
    key: "severity",
    header: "Severity",
    render: (row) => <Badge variant="neutral">{row.severity}</Badge>,
  },
  {
    key: "status",
    header: "Status",
    render: (row) => <Badge variant="neutral">{row.status}</Badge>,
  },
  {
    key: "service",
    header: "Service",
    render: (row) => row.service,
  },
  {
    key: "timestamp",
    header: "Detected At",
    render: (row) => <span className="mono">{row.timestamp}</span>,
  },
];

export function IncidentsPage() {
  const [query, setQuery] = useState("");
  const [severity, setSeverity] = useState("all");
  const [status, setStatus] = useState("all");

  const incidents: IncidentRow[] = [];

  return (
    <div className={layoutStyles.stack}>
      <PageHeader
        title="Incidents"
        subtitle="Track incoming alerts, severity classifications, and Temporal workflow status."
      />

      <Card compact>
        <div className={layoutStyles.filterBar}>
          <div className={layoutStyles.filterSearch}>
            <Input
              id="incident-search"
              label="Search"
              placeholder="Filter by incident ID, title, or service..."
              icon={<Search size={15} />}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          <div className={layoutStyles.filterSelectGroup}>
            <label className={layoutStyles.filterLabel} htmlFor="severity-filter">
              Severity
            </label>
            <select
              id="severity-filter"
              className={layoutStyles.select}
              value={severity}
              onChange={(e) => setSeverity(e.target.value)}
            >
              <option value="all">All Severities</option>
              <option value="sev1">SEV-1 (Critical)</option>
              <option value="sev2">SEV-2 (High)</option>
              <option value="sev3">SEV-3 (Medium)</option>
              <option value="sev4">SEV-4 (Low)</option>
            </select>
          </div>

          <div className={layoutStyles.filterSelectGroup}>
            <label className={layoutStyles.filterLabel} htmlFor="status-filter">
              Status
            </label>
            <select
              id="status-filter"
              className={layoutStyles.select}
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="all">All Statuses</option>
              <option value="open">Open</option>
              <option value="investigating">Investigating</option>
              <option value="verifying">Verifying Fix</option>
              <option value="resolved">Resolved</option>
            </select>
          </div>
        </div>

        <Table
          columns={COLUMNS}
          rows={incidents}
          getRowKey={(row) => row.id}
          emptyState={
            <EmptyState
              icon={<AlertTriangle size={18} />}
              title="No incidents ingested"
              description="Incidents from connected monitoring webhooks and Control Plane API will appear in this table."
            />
          }
        />
      </Card>
    </div>
  );
}
