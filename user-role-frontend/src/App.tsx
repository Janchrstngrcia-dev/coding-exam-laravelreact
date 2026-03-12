import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Home from './pages/Home';
import UserList from './pages/users/UserList';
import UserForm from './pages/users/UserForm';
import RoleList from './pages/roles/RoleList';
import RoleForm from './pages/roles/RoleForm';

function Layout({ children }: { children: React.ReactElement }) {
  return <>
    <Navbar />
    <main>{children}</main>
  </>;
}

function AppRoutes() {
  const { user } = useAuth();
  return (
    <Routes>
      <Route path="/login" element={user ? <Navigate to="/" /> : <Login />} />
      <Route path="/" element={<ProtectedRoute><Layout><Home /></Layout></ProtectedRoute>} />
      <Route path="/users" element={<ProtectedRoute><Layout><UserList /></Layout></ProtectedRoute>} />
      <Route path="/users/create" element={<ProtectedRoute><Layout><UserForm /></Layout></ProtectedRoute>} />
      <Route path="/users/:id/edit" element={<ProtectedRoute><Layout><UserForm /></Layout></ProtectedRoute>} />
      <Route path="/roles" element={<ProtectedRoute><Layout><RoleList /></Layout></ProtectedRoute>} />
      <Route path="/roles/create" element={<ProtectedRoute><Layout><RoleForm /></Layout></ProtectedRoute>} />
      <Route path="/roles/:id/edit" element={<ProtectedRoute><Layout><RoleForm /></Layout></ProtectedRoute>} />
    </Routes>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  );
}