import React, { useState } from 'react';
import type { CreateUserDto } from '../../../domain/dtos/CreateUserDto';
import { useUsers } from '../../../shared/hooks/useUsers';

const RegisterPage: React.FC = () => {
    const { createUser, error, loading } = useUsers();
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
        try {
            await createUser(form);
            alert('Usuario registrado correctamente');
            window.location.href = '/login';
        } catch {
            // error manejado por hook
        }
    };

    return (
        <div className="d-flex justify-content-center align-items-center bg-light" style={{ height: '100vh', width: '100%' }}>
            <form
                onSubmit={handleSubmit}
                className="bg-light p-4 rounded shadow-sm w-100"
                style={{ width: '400px' }}
            >
                <div className="text-center mb-4">
                    <h2 className="fw-bold">Registrar usuario</h2>
                    <p className="text-muted small">Crea una nueva cuenta</p>
                </div>

                {error && (
                    <div className="alert alert-danger py-2 text-center" role="alert">
                        {error}
                    </div>
                )}

                <div className="form-floating mb-3">
                    <input
                        type="text"
                        name="name"
                        id="name"
                        placeholder="Nombre completo"
                        value={form.name}
                        onChange={handleChange}
                        className="form-control"
                        required
                    />
                    <label htmlFor="name">Nombre completo</label>
                </div>

                <div className="form-floating mb-3">
                    <input
                        type="email"
                        name="email"
                        id="email"
                        placeholder="Correo electrónico"
                        value={form.email}
                        onChange={handleChange}
                        className="form-control"
                        required
                    />
                    <label htmlFor="email">Correo electrónico</label>
                </div>

                <div className="form-floating mb-3">
                    <input
                        type="password"
                        name="password"
                        id="password"
                        placeholder="Contraseña"
                        value={form.password}
                        onChange={handleChange}
                        className="form-control"
                        required
                    />
                    <label htmlFor="password">Contraseña</label>
                </div>

                <div className="form-floating mb-3">
                    <select
                        name="type"
                        id="type"
                        value={form.type}
                        onChange={handleChange}
                        className="form-select"
                        required
                    >
                        <option value="user">Usuario</option>
                        <option value="admin">Administrador</option>
                    </select>
                    <label htmlFor="type">Tipo de usuario</label>
                </div>

                <button
                    type="submit"
                    className="btn btn-primary w-100"
                    disabled={loading}
                >
                    {loading ? (
                        <>
                            <span
                                className="spinner-border spinner-border-sm me-2"
                                role="status"
                                aria-hidden="true"
                            ></span>
                            Registrando...
                        </>
                    ) : (
                        'Registrar'
                    )}
                </button>

                <p className="text-center text-muted small mt-4 mb-0">
                    © {new Date().getFullYear()} SPS Group
                </p>
            </form>
        </div>
    );
};

export default RegisterPage;
