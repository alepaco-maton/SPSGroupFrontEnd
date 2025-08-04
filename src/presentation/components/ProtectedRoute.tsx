import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../shared/hooks/useAuth';

interface ProtectedRouteProps {
    children: React.ReactElement;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
    const { isAuthenticated, loading } = useAuth();

    if (loading) return <p>Cargando...</p>;

    if (!isAuthenticated) return <Navigate to="/login" replace />;

    return children;
};

export default ProtectedRoute;
