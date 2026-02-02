import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { apiAuth, apiTasks } from '../services/api';

export interface User {
    email: string;
    name?: string;
    tenantName?: string;
    role?: string;
}

interface AuthContextType {
    user: User | null;
    isAuthenticated: boolean;
    login: (token: string, userData: any) => void;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType>({} as AuthContextType);

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null);

    useEffect(() => {
        const token = localStorage.getItem('workly_token');
        const savedUser = localStorage.getItem('workly_user');
        
        if (token && savedUser) {
            setUser(JSON.parse(savedUser));
        }
    }, []);

    const login = (token: string, userData: any) => {
        localStorage.setItem('workly_token', token);

        // Builds user object from backend response with safe fallbacks
        const userObj: User = {
            email: userData.email || 'user@workly.com',
            name: userData.user || 'User',
            tenantName: userData.tenant || 'Workspace',
            role: 'Admin'
        };

        localStorage.setItem('workly_user', JSON.stringify(userObj));
        setUser(userObj);
    };

    const logout = () => {
        localStorage.removeItem('workly_token');
        localStorage.removeItem('workly_user');
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => useContext(AuthContext);
