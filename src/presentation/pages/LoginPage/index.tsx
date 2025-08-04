import React, { useState } from 'react';
import { useAuth } from '../../../shared/hooks/useAuth';
import type { LoginDto } from '../../../domain/dtos/LoginDto';
import { useNavigate } from 'react-router-dom';

const LoginPage: React.FC = () => {
    const { login, error, loading } = useAuth();
    const [form, setForm] = useState<LoginDto>({ email: 'admin@spsgroup.com.br', password: '1234' });

    const navigate = useNavigate();

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await login(form);
            navigate('/users');
        } catch (error) {
            console.error("Error durante el inicio de sesión:", error);
        }
    };

    return (
        <div className="d-flex justify-content-center align-items-center bg-light" style={{ height: '100%', width: '100%' }}>
            <form
                onSubmit={handleSubmit}
                className="bg-light p-4 rounded shadow-sm w-100"
                style={{ width: '600px' }}
            >
                <div className="text-center mb-4">
                    <h2 className="fw-bold">Iniciar sesión</h2>
                    <p className="text-muted small">Accede con tus credenciales</p>
                </div>

                {error && (
                    <div className="alert alert-danger py-2 text-center" role="alert">
                        {error}
                    </div>
                )}

                <div className="form-floating mb-3">
                    <input
                        type="email"
                        className="form-control"
                        id="email"
                        name="email"
                        placeholder="Correo electrónico"
                        value={form.email}
                        onChange={handleChange}
                        required
                    />
                    <label htmlFor="email">Correo electrónico</label>
                </div>

                <div className="form-floating mb-3">
                    <input
                        type="password"
                        className="form-control"
                        id="password"
                        name="password"
                        placeholder="Contraseña"
                        value={form.password}
                        onChange={handleChange}
                        required
                    />
                    <label htmlFor="password">Contraseña</label>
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
                            Cargando...
                        </>
                    ) : (
                        'Ingresar'
                    )}
                </button>

                <p className="text-center text-muted small mt-4 mb-0">
                    © {new Date().getFullYear()} SPS Group
                </p>
            </form>
        </div>
    );
};

export default LoginPage;
