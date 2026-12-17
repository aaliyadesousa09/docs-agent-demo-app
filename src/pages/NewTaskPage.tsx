import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { membersApi, tasksApi } from '@/api/tasks';
import type { Member, TaskPriority } from '@/api/types';

export default function NewTaskPage() {
  const navigate = useNavigate();
  const [members, setMembers] = useState<Member[]>([]);
  const [form, setForm] = useState({ title: '', description: '', priority: 'medium' as TaskPriority, assignee_id: '', due_date: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);

  useEffect(() => { membersApi.list().then(setMembers).catch(() => setMembers([])); }, []);

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm(f => ({ ...f, [k]: e.target.value }));

  function validate() {
    const e: Record<string, string> = {};
    if (!form.title.trim()) e.title = 'Title is required.';
    else if (form.title.length > 120) e.title = 'Title can be at most 120 characters.';
    if (!form.assignee_id) e.assignee_id = 'Choose who the task is for.';
    if (!form.due_date) e.due_date = 'Due date is required.';
    else if (form.due_date < new Date().toISOString().slice(0, 10)) e.due_date = 'Due date cannot be in the past.';
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function submit(ev: React.FormEvent) {
    ev.preventDefault();
    if (!validate()) return;
    setSaving(true);
    try {
      const task = await tasksApi.create({ ...form, assignee_id: Number(form.assignee_id) });
      navigate(`/tasks/${task.id}`);
    } catch {
      setErrors({ form: 'Could not save the task. Try again.' });
      setSaving(false);
    }
  }

  return (
    <section>
      <header className="page-head"><h1>New task</h1></header>
      <form className="card form" onSubmit={submit} noValidate>
        {errors.form && <p className="error">{errors.form}</p>}
        <label>Title *<input value={form.title} onChange={set('title')} placeholder="What needs doing?" maxLength={120} /></label>
        {errors.title && <p className="error">{errors.title}</p>}
        <label>Description<textarea value={form.description} onChange={set('description')} rows={4} placeholder="Add details (optional)" /></label>
        <label>Priority
          <select value={form.priority} onChange={set('priority')}>
            <option value="low">Low</option><option value="medium">Medium</option><option value="high">High</option>
          </select>
        </label>
        <label>Assignee *
          <select value={form.assignee_id} onChange={set('assignee_id')}>
            <option value="">Select a team member</option>
            {members.map(m => <option key={m.id} value={m.id}>{m.full_name}</option>)}
          </select>
        </label>
        {errors.assignee_id && <p className="error">{errors.assignee_id}</p>}
        <label>Due date *<input type="date" value={form.due_date} onChange={set('due_date')} /></label>
        {errors.due_date && <p className="error">{errors.due_date}</p>}
        <div className="actions">
          <button type="button" onClick={() => navigate('/tasks')}>Cancel</button>
          <button className="primary" type="submit" disabled={saving}>{saving ? 'Saving…' : 'Create task'}</button>
        </div>
      </form>
    </section>
  );
}
