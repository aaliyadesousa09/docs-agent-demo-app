import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { tasksApi } from '@/api/tasks';
import type { Task, TaskStatus } from '@/api/types';
import { PRIORITY_LABEL, STATUS_LABEL } from './labels';

export default function TasksPage() {
  const navigate = useNavigate();
  const [status, setStatus] = useState<TaskStatus | ''>('');
  const [tasks, setTasks] = useState<Task[] | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    setTasks(null);
    tasksApi.list(status || undefined).then(setTasks).catch(() => setError('Could not load tasks. Try again.'));
  }, [status]);

  return (
    <section>
      <header className="page-head">
        <h1>Tasks</h1>
        <button onClick={() => window.print()}>Export</button>
        <button className="primary" onClick={() => navigate('/tasks/new')}>New task</button>
      </header>

      <div className="toolbar">
        <label>
          Status
          <select value={status} onChange={e => setStatus(e.target.value as TaskStatus | '')}>
            <option value="">All</option>
            <option value="open">Open</option>
            <option value="in_progress">In progress</option>
            <option value="done">Done</option>
          </select>
        </label>
      </div>

      {error && <p className="error">{error}</p>}
      {!tasks && !error && <p className="muted">Loading tasks…</p>}
      {tasks && tasks.length === 0 && <p className="muted">No tasks yet. Click New task to add one.</p>}
      {tasks && tasks.length > 0 && (
        <table>
          <thead>
            <tr><th>Title</th><th>Assignee</th><th>Priority</th><th>Status</th><th>Due date</th></tr>
          </thead>
          <tbody>
            {tasks.map(t => (
              <tr key={t.id}>
                <td><Link to={`/tasks/${t.id}`}>{t.title}</Link></td>
                <td>{t.assignee_name}</td>
                <td><span className={`badge ${t.priority}`}>{PRIORITY_LABEL[t.priority]}</span></td>
                <td>{STATUS_LABEL[t.status]}</td>
                <td>{new Date(t.due_date).toLocaleDateString('en-IN')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}
