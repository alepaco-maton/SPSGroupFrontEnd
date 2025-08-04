import React, { useState } from 'react';
import type { CreateUserDto } from '../../domain/dtos/CreateUserDto';

interface UserFormProps {
    onCreate: (user: CreateUserDto) => Promise<void>;
}

const UserForm: React.FC<UserFormProps> = ({ onCreate }) => {
    const [form, setForm] = useState<CreateUserDto>({
        name: '',
        email: '',
        password: '',
        type: 'user',
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        await onCreate(form);
        setForm({ name: '', email: '', password: '', type: 'user' });
    };

    return (
        <div
            className="d-flex justify-content-center align-items-center"
            style={{ backgroundColor: '#f8f9fa' }}
        >
            <form onSubmit={handleSubmit} className="bg-light p-4 rounded shadow-sm" style={{ width: '400px' }}>
                <h2 className="h5 mb-4 fw-semibold text-center">Crear nuevo usuario</h2>

                <div className="mb-3">
                    <input
                        type="text"
                        name="name"
                        placeholder="Nombre completo"
                        value={form.name}
                        onChange={handleChange}
                        className="form-control"
                        required
                    />
                </div>

                <div className="mb-3">
                    <input
                        type="email"
                        name="email"
                        placeholder="Correo electrónico"
                        value={form.email}
                        onChange={handleChange}
                        className="form-control"
                        required
                    />
                </div>

                <div className="mb-3">
                    <input
                        type="password"
                        name="password"
                        placeholder="Contraseña"
                        value={form.password}
                        onChange={handleChange}
                        className="form-control"
                        required
                    />
                </div>

                <div className="mb-4">
                    <select
                        name="type"
                        value={form.type}
                        onChange={handleChange}
                        className="form-select"
                        required
                    >
                        <option value="user">Usuario</option>
                        <option value="admin">Administrador</option>
                    </select>
                </div>

                <button
                    type="submit"
                    className="btn btn-primary w-100"
                >
                    Crear usuario
                </button>
            </form>
        </div>
    );
};

export default UserForm;
