import React from 'react';
import type { UserResponseDto } from '../../domain/dtos/UserResponseDto';

interface UserTableProps {
    users: UserResponseDto[];
    onUpdate: (id: string, user: Partial<UserResponseDto>) => Promise<void>;
    onDelete: (id: string) => Promise<void>;
}

const UserTable: React.FC<UserTableProps> = ({ users, onUpdate, onDelete }) => {
    return (
        <div className="table-responsive">
            <table className="table table-bordered table-hover align-middle">
                <thead className="table-light">
                    <tr>
                        <th>Nombre</th>
                        <th>Email</th>
                        <th>Tipo</th>
                        <th className="text-center" style={{ minWidth: '100px' }}>Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {users.length === 0 ? (
                        <tr>
                            <td colSpan={4} className="text-center text-muted fst-italic py-4">
                                No hay usuarios para mostrar.
                            </td>
                        </tr>
                    ) : (
                        users.map(({ id, name, email, type }) => (
                            <tr key={id}>
                                <td>{name}</td>
                                <td>{email}</td>
                                <td className="text-capitalize">{type}</td>
                                <td className="text-center">
                                    <button
                                        onClick={() => {
                                            if (window.confirm(`¿Eliminar usuario ${name}?`)) {
                                                onDelete(id);
                                            }
                                        }}
                                        className="btn btn-sm btn-danger"
                                        aria-label={`Eliminar usuario ${name}`}
                                    >
                                        Eliminar
                                    </button>
                                </td>
                            </tr>
                        ))
                    )}
                </tbody>
            </table>
        </div>
    );
};

export default UserTable;
