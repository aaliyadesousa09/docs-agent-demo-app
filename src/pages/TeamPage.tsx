import { useEffect, useState } from 'react';
import { membersApi } from '@/api/tasks';
import type { Member } from '@/api/types';

export default function TeamPage() {
  const [members, setMembers] = useState<Member[] | null>(null);
  const [error, setError] = useState('');

  useEffect(() => { membersApi.list().then(setMembers).catch(() => setError('Could not load the team. Try again.')); }, []);

  return (
    <section>
      <header className="page-head"><h1>Team</h1></header>
      {error && <p className="error">{error}</p>}
      {!members && !error && <p className="muted">Loading your team…</p>}
      {members && (
        <table>
          <thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Open tasks</th></tr></thead>
          <tbody>
            {members.map(m => (
              <tr key={m.id}>
                <td>{m.full_name}</td>
                <td>{m.email}</td>
                <td>{m.role === 'admin' ? 'Admin' : 'Agent'}</td>
                <td>{m.open_tasks}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}
