import { useEffect, useState } from 'react';
import { reportsApi } from '@/api/tasks';
import type { TaskReport } from '@/api/types';
import { PRIORITY_LABEL, STATUS_LABEL } from './labels';

export default function ReportsPage() {
  const [report, setReport] = useState<TaskReport | null>(null);
  const [error, setError] = useState('');

  useEffect(() => { reportsApi.summary().then(setReport).catch(() => setError('Could not load the report. Try again.')); }, []);

  if (error) return <section><h1>Reports</h1><p className="error">{error}</p></section>;
  if (!report) return <section><h1>Reports</h1><p className="muted">Loading report…</p></section>;

  return (
    <section>
      <header className="page-head"><h1>Reports</h1></header>
      <div className="cards">
        <div className="card stat"><div className="muted">Overdue tasks</div><div className="big">{report.overdue_count}</div></div>
      </div>
      <h2>Tasks by status</h2>
      <table>
        <thead><tr><th>Status</th><th>Tasks</th></tr></thead>
        <tbody>{report.by_status.map(r => <tr key={r.status}><td>{STATUS_LABEL[r.status]}</td><td>{r.count}</td></tr>)}</tbody>
      </table>
      <h2>Tasks by priority</h2>
      <table>
        <thead><tr><th>Priority</th><th>Tasks</th></tr></thead>
        <tbody>{report.by_priority.map(r => <tr key={r.priority}><td>{PRIORITY_LABEL[r.priority]}</td><td>{r.count}</td></tr>)}</tbody>
      </table>
    </section>
  );
}
