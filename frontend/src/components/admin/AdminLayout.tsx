import { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
    Award, BarChart3, Earth, Globe2, HelpCircle, Landmark, LayoutDashboard, LogOut, Menu, Users, X,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { ToastProvider } from './AdminUI';

const NAV = [
    { to: '/admin', label: 'Tableau de bord', icon: LayoutDashboard, end: true },
    { to: '/admin/users', label: 'Enfants', icon: Users },
    { to: '/admin/progress', label: 'Progression', icon: BarChart3 },
    { to: '/admin/continents', label: 'Continents', icon: Earth },
    { to: '/admin/countries', label: 'Pays & contenu', icon: Globe2 },
    { to: '/admin/questions', label: 'Questions & réponses', icon: HelpCircle },
    { to: '/admin/collectibles', label: 'Monuments & objets', icon: Landmark },
    { to: '/admin/badges', label: 'Récompenses', icon: Award },
];

export default function AdminLayout() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [open, setOpen] = useState(false);

    const handleLogout = () => {
        logout();
        navigate('/login', { replace: true });
    };

    const sidebar = (
        <nav className="flex flex-col h-full">
            <div className="flex items-center gap-2 px-5 py-5 border-b border-slate-800">
                <span className="text-2xl emoji">🌍</span>
                <div>
                    <p className="font-bold text-white leading-tight">World Explorer</p>
                    <p className="text-xs text-cyan-400">Espace administrateur</p>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
                {NAV.map(({ to, label, icon: Icon, end }) => (
                    <NavLink
                        key={to}
                        to={to}
                        end={end}
                        onClick={() => setOpen(false)}
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${isActive
                                ? 'bg-gradient-to-r from-indigo-600/30 to-cyan-600/20 text-white border border-indigo-500/30'
                                : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                            }`
                        }
                    >
                        <Icon size={18} /> {label}
                    </NavLink>
                ))}
            </div>

            <div className="p-4 border-t border-slate-800">
                <div className="flex items-center gap-3 mb-3">
                    <span className="text-2xl emoji">{user?.avatarUrl || '👨‍💼'}</span>
                    <div className="min-w-0">
                        <p className="text-sm font-semibold text-white truncate">{user?.name}</p>
                        <p className="text-xs text-slate-500 truncate">{user?.email}</p>
                    </div>
                </div>
                <button
                    onClick={handleLogout}
                    className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-sm text-rose-300 bg-rose-500/10 hover:bg-rose-500/20 transition-colors"
                >
                    <LogOut size={16} /> Déconnexion
                </button>
            </div>
        </nav>
    );

    return (
        <ToastProvider>
            <div className="min-h-screen bg-slate-950 text-white flex">
                {/* Sidebar desktop */}
                <aside className="hidden lg:block w-64 shrink-0 bg-slate-900/70 border-r border-slate-800 sticky top-0 h-screen">
                    {sidebar}
                </aside>

                {/* Sidebar mobile */}
                {open && (
                    <div className="lg:hidden fixed inset-0 z-40 bg-black/60" onClick={() => setOpen(false)}>
                        <aside className="w-64 h-full bg-slate-900 border-r border-slate-800" onClick={(e) => e.stopPropagation()}>
                            {sidebar}
                        </aside>
                    </div>
                )}

                <div className="flex-1 min-w-0">
                    <header className="lg:hidden sticky top-0 z-30 flex items-center gap-3 px-4 py-3 bg-slate-950/80 backdrop-blur border-b border-slate-800">
                        <button onClick={() => setOpen(!open)} className="p-2 rounded-lg hover:bg-slate-800" aria-label="Menu">
                            {open ? <X size={20} /> : <Menu size={20} />}
                        </button>
                        <span className="font-bold">Admin — World Explorer</span>
                    </header>

                    <main className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
                        <Outlet />
                    </main>
                </div>
            </div>
        </ToastProvider>
    );
}