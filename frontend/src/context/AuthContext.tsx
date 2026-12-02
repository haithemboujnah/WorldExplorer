import { createContext, useContext, useState, type ReactNode } from 'react';
import type { AuthResponse, User } from '../types/auth';

export const ADMIN_ROLE = 'Administrateur';

interface AuthContextType {
    user: User | null;
    token: string | null;
    login: (data: AuthResponse) => void;
    logout: () => void;
    isAuthenticated: boolean;
    isAdmin: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// ✅ Lecture synchrone du localStorage : évite la redirection vers /login au rafraîchissement
function readSavedUser(): User | null {
    try {
        const saved = localStorage.getItem('wx_user');
        return saved ? (JSON.parse(saved) as User) : null;
    } catch {
        return null;
    }
}

export function AuthProvider({ children }: { children: ReactNode }) {
    const [token, setToken] = useState<string | null>(() => localStorage.getItem('wx_token'));
    const [user, setUser] = useState<User | null>(() => readSavedUser());

    const login = (data: AuthResponse) => {
        localStorage.setItem('wx_token', data.token);
        localStorage.setItem('wx_user', JSON.stringify(data.user));
        setToken(data.token);
        setUser(data.user);
    };

    const logout = () => {
        localStorage.removeItem('wx_token');
        localStorage.removeItem('wx_user');
        setToken(null);
        setUser(null);
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                token,
                login,
                logout,
                isAuthenticated: !!token,
                isAdmin: user?.role === ADMIN_ROLE,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error('useAuth must be inside AuthProvider');
    return ctx;
}