import React from 'react';

interface MainLayoutProps {
    children: React.ReactNode;
}

const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
    return (
        <div className="min-h-screen flex flex-col">
            <header className="bg-blue-600 text-white p-4 font-bold">Sistema de Usuarios</header>
            <main className="flex-grow container mx-auto p-6">{children}</main>
            <footer className="bg-gray-200 p-4 text-center text-sm">© 2025 Mi Empresa</footer>
        </div>
    );
};

export default MainLayout;
