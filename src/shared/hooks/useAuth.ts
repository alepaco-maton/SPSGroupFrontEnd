import { useState, useEffect, useCallback } from 'react';
import type { AuthResponseDto } from '../../domain/dtos/AuthResponseDto';
import { authProvider } from '../../infrastructure/auth/authProvider';
import type { LoginDto } from '../../domain/dtos/LoginDto';
import * as JwtDecode from 'jwt-decode';
import type { UserInfoDto } from '../../domain/dtos/UserResponseDto';
import { useNavigate } from 'react-router-dom';

export function useAuth() {
    const [user, setUser] = useState<AuthResponseDto['user'] | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const navigate = useNavigate();

    useEffect(() => {
        const token = authProvider.getToken();
        if (token) {
            try {
                const user = JwtDecode.jwtDecode<UserInfoDto>(token);
                setUser(user);
                navigate('/users');
            } catch (err) {
                console.error("Error al decodificar token:", err);
                authProvider.logout();
                setUser(null);
            }
        } else {
            setUser(null);
        }
        setLoading(false);

    }, []);

    const login = useCallback(async (credentials: LoginDto) => {
        setLoading(true);
        setError(null);
        try {
            const authResponse: AuthResponseDto = await authProvider.login(credentials);
            setUser(authResponse.user);
            setLoading(false);
            console.log('useAuth login se llamo a la api authProvider.login(credentials)');
        } catch (err: any) {
            if (err.response && err.response.data) {
                const errorMessage = err.response.data.errors.message[0] || 'Error desconocido';
                setError(`Error : ${errorMessage}`);
            } else {
                setError('Error : No se pudo conectar con el servidor.');
            }
            setLoading(false);
            throw err;
        }
    }, []);

    const logout = useCallback(() => {
        authProvider.logout();
        setUser(null);
    }, []);

    return {
        user,
        loading,
        error,
        login,
        logout,
        isAuthenticated: !!user,
    };
}
