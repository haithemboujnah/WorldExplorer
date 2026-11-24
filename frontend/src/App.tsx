import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import CountryDetailPage from './pages/CountryDetailPage';
import CollectionPage from './pages/Collection';
import Profile from './pages/Profile';
import BadgesPage from './pages/Badges';
import ProgressPage from './pages/Progress';
import AvatarCustomize from './pages/AvatarCustomize';

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? <>{children}</> : <Navigate to="/login" replace />;
}

function PublicOnlyRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuth();
  return !isAuthenticated ? <>{children}</> : <Navigate to="/dashboard" replace />;
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<PublicOnlyRoute><Login /></PublicOnlyRoute>} />
      <Route path="/signup" element={<PublicOnlyRoute><Signup /></PublicOnlyRoute>} />
      <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
      <Route path="/country/:id" element={<ProtectedRoute><CountryDetailPage /></ProtectedRoute>} />
      <Route path="/collection" element={ <ProtectedRoute> <CollectionPage /> </ProtectedRoute> } />
      <Route path="/profile" element={ <ProtectedRoute> <Profile /></ProtectedRoute>} />
      <Route path="/badges" element={<ProtectedRoute><BadgesPage /></ProtectedRoute>} />
      <Route path="/progress" element={ <ProtectedRoute><ProgressPage /></ProtectedRoute>} />
      <Route path="/avatar" element={<ProtectedRoute><AvatarCustomize /></ProtectedRoute>}/>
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