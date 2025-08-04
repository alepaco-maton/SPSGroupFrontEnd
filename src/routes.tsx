import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom'; 
import LoginPage from './presentation/pages/LoginPage';
import RegisterPage from './presentation/pages/RegisterPage';
import ProtectedRoute from './presentation/components/ProtectedRoute';
import MainLayout from './presentation/layout/MainLayout';
import UsersPage from './presentation/pages/UsersPage';
import { routesConfig } from './config/routes.config';
import AuthLayout from './presentation/layout/AuthLayout';
  
const Router: React.FC = () => (
    <Routes>
        <Route element={<AuthLayout />}>
            <Route path={routesConfig.login} element={<LoginPage />} />
            <Route path={routesConfig.register} element={<RegisterPage />} />
        </Route>

        <Route
            path={routesConfig.users}
            element={
                <ProtectedRoute>
                    <MainLayout>
                        <UsersPage />
                    </MainLayout>
                </ProtectedRoute>
            }
        />

        <Route path="*" element={<Navigate to={routesConfig.login} replace />} />
    </Routes>
);

export default Router;
 