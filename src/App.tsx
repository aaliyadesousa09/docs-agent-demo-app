import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from './Layout';
import TasksPage from '@/pages/TasksPage';
import NewTaskPage from '@/pages/NewTaskPage';
import TaskDetailPage from '@/pages/TaskDetailPage';
import TeamPage from '@/pages/TeamPage';
import ReportsPage from '@/pages/ReportsPage';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Navigate to="/tasks" replace />} />
        <Route path="/tasks" element={<TasksPage />} />
        <Route path="/tasks/new" element={<NewTaskPage />} />
        <Route path="/tasks/:id" element={<TaskDetailPage />} />
        <Route path="/team" element={<TeamPage />} />
        <Route path="/reports" element={<ReportsPage />} />
      </Route>
    </Routes>
  );
}
