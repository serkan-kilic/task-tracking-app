import { Route, Routes } from 'react-router';
import { AppLayout } from './layouts/AppLayout';
import { TasksPage } from './pages/TasksPage';
import { ReportsPage } from './pages/ReportsPage';
import { NotFoundPage } from './pages/NotFoundPage';

export default function App() {
  return(
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<TasksPage />} />
        <Route path='reports' element={<ReportsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
