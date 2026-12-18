import { NavLink, Outlet } from 'react-router-dom';

export default function Layout() {
  return (
    <div className="shell">
      <aside className="sidebar">
        <div className="brand">Task Desk</div>
        <nav>
          <NavLink to="/tasks">Tasks</NavLink>
          <NavLink to="/team">Team</NavLink>
          <NavLink to="/reports">Reports</NavLink>
        </nav>
      </aside>
      <main className="content">
        <Outlet />
      </main>
    </div>
  );
}
