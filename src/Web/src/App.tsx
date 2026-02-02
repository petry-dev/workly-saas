import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import type { ReactNode, ReactElement } from 'react';
import { AuthProvider } from './shared/contexts/AuthContext';
import { useAuth } from './shared/contexts/AuthContext';

import { Login } from './modules/Auth/pages/Login';
import { Register } from './modules/Auth/pages/Register';
import { ForgotPassword } from './modules/Auth/pages/ForgotPassword';
import { DashboardHome } from './modules/Dashboard/pages/DashboardHome';
import { BoardDetails } from './modules/Kanban/pages/BoardDetails';

function PrivateRoute({ children }: { children: ReactNode }): ReactElement | null {
    const { isAuthenticated } = useAuth();

    // Guards routes that require authentication
    return isAuthenticated ? (children as ReactElement) : <Navigate to="/" />;
}

function App() {
    return (
        <BrowserRouter>
            <AuthProvider>
                <Routes>
                    <Route path="/" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/forgot-password" element={<ForgotPassword />} />
                    
                    <Route 
                        path="/dashboard" 
                        element={
                            <PrivateRoute>
                                <DashboardHome />
                            </PrivateRoute>
                        } 
                    />
                    
                    <Route 
                        path="/board/:boardId" 
                        element={
                            <PrivateRoute>
                                <BoardDetails />
                            </PrivateRoute>
                        } 
                    />
                </Routes>
            </AuthProvider>
        </BrowserRouter>
    );
}

export default App;
