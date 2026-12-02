import type { ReactNode } from 'react';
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

// ===== ADMIN =====
import AdminLayout from './components/admin/AdminLayout';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminUsers from './pages/admin/AdminUsers';
import AdminProgress from './pages/admin/AdminProgress';
import AdminUserProgress from './pages/admin/AdminUserProgress';
import AdminContinents from './pages/admin/AdminContinents';
import AdminCountries from './pages/admin/AdminCountries';
import AdminCountryForm from './pages/admin/AdminCountryForm';
import AdminQuestions from './pages/admin/AdminQuestions';
import AdminCollectibles from './pages/admin/AdminCollectibles';
import AdminBadges from './pages/admin/AdminBadges';

/** Espace enfant : connecté ET pas admin (un admin n'a pas de pays d'origine). */
function ProtectedRoute({ children }: { children: ReactNode }) {
    const { isAuthenticated, isAdmin } = useAuth();
    if (!isAuthenticated) return <Navigate to="/login" replace />;
    if (isAdmin) return <Navigate to="/admin" replace />;
    return <>{children}</>;
}

/** Espace admin : connecté ET rôle Administrateur (A01). */
function AdminRoute({ children }: { children: ReactNode }) {
    const { isAuthenticated, isAdmin } = useAuth();
    if (!isAuthenticated) return <Navigate to="/login" replace />;
    if (!isAdmin) return <Navigate to="/dashboard" replace />;
    return <>{children}</>;
}

function PublicOnlyRoute({ children }: { children: ReactNode }) {
    const { isAuthenticated, isAdmin } = useAuth();
    if (!isAuthenticated) return <>{children}</>;
    return <Navigate to={isAdmin ? '/admin' : '/dashboard'} replace />;
}

function HomeRedirect() {
    const { isAuthenticated, isAdmin } = useAuth();
    if (!isAuthenticated) return <Navigate to="/login" replace />;
    return <Navigate to={isAdmin ? '/admin' : '/dashboard'} replace />;
}

function AppRoutes() {
    return (
        <Routes>
            <Route path="/login" element={<PublicOnlyRoute><Login /></PublicOnlyRoute>} />
            <Route path="/signup" element={<PublicOnlyRoute><Signup /></PublicOnlyRoute>} />

            {/* ===== Espace enfant ===== */}
            <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
            <Route path="/country/:id" element={<ProtectedRoute><CountryDetailPage /></ProtectedRoute>} />
            <Route path="/collection" element={<ProtectedRoute><CollectionPage /></ProtectedRoute>} />
            <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
            <Route path="/badges" element={<ProtectedRoute><BadgesPage /></ProtectedRoute>} />
            <Route path="/progress" element={<ProtectedRoute><ProgressPage /></ProtectedRoute>} />
            <Route path="/avatar" element={<ProtectedRoute><AvatarCustomize /></ProtectedRoute>} />

            {/* ===== Espace administrateur ===== */}
            <Route path="/admin" element={<AdminRoute><AdminLayout /></AdminRoute>}>
                <Route index element={<AdminDashboard />} />
                <Route path="users" element={<AdminUsers />} />
                <Route path="progress" element={<AdminProgress />} />
                <Route path="progress/:id" element={<AdminUserProgress />} />
                <Route path="continents" element={<AdminContinents />} />
                <Route path="countries" element={<AdminCountries />} />
                <Route path="countries/new" element={<AdminCountryForm />} />
                <Route path="countries/:id" element={<AdminCountryForm />} />
                <Route path="questions" element={<AdminQuestions />} />
                <Route path="collectibles" element={<AdminCollectibles />} />
                <Route path="badges" element={<AdminBadges />} />
            </Route>

            <Route path="/" element={<HomeRedirect />} />
            <Route path="*" element={<HomeRedirect />} />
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