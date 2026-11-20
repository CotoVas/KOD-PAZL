import { BrowserRouter, Route, Routes } from 'react-router';
import { TestsPage } from './pages/TestPage';
import { ProfilePage } from './pages/ProfilePage';
import { AppLayout } from './components/AppLayout';
import { AdminLayout } from './components/AdminLayout';
import { AdminMainPage, AdminTestsPage, AdminUsersPage } from './pages/AdminPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="app" element={<AppLayout />}>
          <Route path="tests" element={<TestsPage />} />
          <Route path="profile" element={<ProfilePage />} />
        </Route>

        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminMainPage />} />
          <Route path="tests" element={<AdminTestsPage />} />
          <Route path="users" element={<AdminUsersPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;