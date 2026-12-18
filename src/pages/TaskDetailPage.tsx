import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { tasksApi } from '@/api/tasks';
import type { Task, TaskStatus } from '@/api/types';
import { PRIORITY_LABEL, STATUS_LABEL } from './labels';

const NEXT: Record<TaskStatus, { to: TaskStatus; label: string } | null> = {
  open: { to: 'in_progress', label: 'Start task' },
  in_progress: { to: 'done', label: 'Mark as done' },
  done: { to: 'open', label: 'Reopen task' },
};

export default function TaskDetailPage() {
  const { id = '' } = useParams();
  const [task, setTask] = useState<Task | null>(null);
  const [error, setError] = useState('');

  useEffect(() => { tasksApi.get(id).then(setTask).catch(() => setError('This task could not be found.')); }, [id]);

  async function advance() {
    if (!task) return;
    const next = NEXT[task.status];
    if (next) setTask(await tasksApi.setStatus(task.id, next.to));
  }

  if (error) return <section><p className="error">{error}</p><Link to="/tasks">Back to tasks</Link></section>;
  if (!task) return <section><p className="muted">Loading task…</p></section>;
  const next = NEXT[task.status];

  return (
    <section>
      <Link to="/tasks" className="back">← Tasks</Link>
      <header className="page-head">
        <h1>{task.title}</h1>
        {next && <button className="primary" onClick={advance}>{next.label}</button>}
      </header>
      <div className="card">
        <dl className="details">
          <dt>Status</dt><dd>{STATUS_LABEL[task.status]}</dd>
          <dt>Priority</dt><dd><span className={`badge ${task.priority}`}>{PRIORITY_LABEL[task.priority]}</span></dd>
          <dt>Assignee</dt><dd>{task.assignee_name}</dd>
          <dt>Due date</dt><dd>{new Date(task.due_date).toLocaleDateString('en-IN')}</dd>
          <dt>Created</dt><dd>{new Date(task.created_at).toLocaleString('en-IN')}</dd>
        </dl>
        <h2>Description</h2>
        <p>{task.description || <span className="muted">No description.</span>}</p>
      </div>
    </section>
  );
}
