import { Navigate, Route, Routes } from 'react-router-dom';
import { AppShell } from './components/AppShell';
import { Dashboard } from './pages/Dashboard';
import { Analyze } from './pages/Analyze';
import { LessonPage } from './pages/LessonPage';
import { Library } from './pages/Library';
import { Explore } from './pages/Explore';
import { CategoryPage } from './pages/CategoryPage';
import { Profile } from './pages/Profile';

export default function App() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route index element={<Dashboard />} />
        <Route path="analyze" element={<Analyze />} />
        <Route path="lesson/:id" element={<LessonPage />} />
        <Route path="library" element={<Library />} />
        <Route path="explore" element={<Explore />} />
        <Route path="explore/:categoryId" element={<CategoryPage />} />
        <Route path="profile" element={<Profile />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
