import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import type { UserRole } from './types';

const STORAGE_KEY = 'role';

function getSavedRole(): UserRole | null {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved === 'admin' || saved === 'user' ? saved : null;
}

type AuthContextType = {
    role: UserRole | null;
    isChecking: boolean;
    login: (newRole: UserRole, remember: boolean) => void;
    logout: () => void;
};

const AuthContext = createContext<AuthContextType | null>(null);

type AuthProviderProps = {
    children: ReactNode;
};

export function AuthProvider({ children }: AuthProviderProps) {
    const [role, setRole] = useState<UserRole | null>(getSavedRole);
    const isChecking = false;

    function login(newRole: UserRole, remember: boolean) {
        setRole(newRole);
        if (remember) {
            localStorage.setItem(STORAGE_KEY, newRole);
        }
    }

    function logout() {
        setRole(null);
        localStorage.removeItem(STORAGE_KEY);
    }

    return (
        <AuthContext.Provider value={{ role, isChecking, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth должен использоваться внутри AuthProvider');
    }
    return context;
}