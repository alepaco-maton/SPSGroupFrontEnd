import React from 'react';
import { useUsers } from '../../../shared/hooks/useUsers';
import UserForm from '../../components/UserForm';
import UserTable from '../../components/UserTable';
import { useAuth } from '../../../shared/hooks/useAuth';
import { useNavigate } from 'react-router-dom';


const UsersPage: React.FC = () => {
    const { users, loading, error, createUser, updateUser, deleteUser } = useUsers();
    const { logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <div className="container-fluid bg-light p-4 min-vh-100"
            style={{ width: '80vw' }}
        >
            <div className="d-flex justify-content-between align-items-center mb-4 border-bottom pb-3">
                <h1 className="fw-bold">Gestión de Usuarios</h1>
                <button
                    onClick={handleLogout}
                    className="btn btn-outline-danger"
                >
                    Cerrar sesión
                </button>
            </div>

            {error && (
                <div className="alert alert-danger" role="alert">
                    {error}
                </div>
            )}

            <div className="mb-4">
                <UserForm onCreate={createUser} />
            </div>

            {loading ? (
                <div className="text-center">
                    <div className="spinner-border text-primary" role="status">
                        <span className="visually-hidden">Cargando usuarios...</span>
                    </div>
                    <p className="mt-2">Cargando usuarios...</p>
                </div>
            ) : (
                <UserTable users={users} onUpdate={updateUser} onDelete={deleteUser} />
            )}
        </div>
    );
};

export default UsersPage;

