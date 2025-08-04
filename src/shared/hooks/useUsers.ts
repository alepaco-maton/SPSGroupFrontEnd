import { useState, useEffect, useCallback } from 'react';
import type { UserResponseDto } from '../../domain/dtos/UserResponseDto';
import { userApi } from '../../infrastructure/api/userApi';
import type { UpdateUserDto } from '../../domain/dtos/UpdateUserDto';
import type { CreateUserDto } from '../../domain/dtos/CreateUserDto';

export function useUsers() {
    const [users, setUsers] = useState<UserResponseDto[]>([]);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const fetchUsers = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const data = await userApi.getAll();
            setUsers(data);
            setLoading(false);
        } catch (err) {
            setError('Error al cargar usuarios');
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchUsers();
    }, [fetchUsers]);

    const createUser = useCallback(
        async (user: CreateUserDto) => {
            setLoading(true);
            setError(null);
            try {
                await userApi.create(user);
                await fetchUsers();
            } catch (err: any) {
                if (err.response && err.response.data) {
                    var errorMessage = '';
                    if (Array.isArray(err.response.data.errors)) {
                        errorMessage = err.response.data.errors[0].message
                    } else {
                        errorMessage = err.response.data.errors.message[0] || 'Error desconocido';
                    }
                    setError(`Error : ${errorMessage}`);
                } else {
                    setError('Error : No se pudo conectar con el servidor.');
                }
            } finally {
                setLoading(false);
            }
        },
        [fetchUsers]
    );

    const updateUser = useCallback(
        async (id: string, user: UpdateUserDto) => {
            setLoading(true);
            setError(null);
            try {
                await userApi.update(id, user);
                await fetchUsers();
            } catch (err: any) {
                if (err.response && err.response.data) {
                    var errorMessage = '';
                    if (Array.isArray(err.response.data.errors)) {
                        errorMessage = err.response.data.errors[0].message
                    } else {
                        errorMessage = err.response.data.errors.message[0] || 'Error desconocido';
                    }
                    setError(`Error : ${errorMessage}`);
                } else {
                    setError('Error : No se pudo conectar con el servidor.');
                }
            } finally {
                setLoading(false);
            }
        },
        [fetchUsers]
    );

    const deleteUser = useCallback(
        async (id: string) => {
            setLoading(true);
            setError(null);
            try {
                await userApi.delete(id);
                await fetchUsers();
            } catch (err: any) {
                if (err.response && err.response.data) {
                    var errorMessage = '';
                    if (Array.isArray(err.response.data.errors)) {
                        errorMessage = err.response.data.errors[0].message
                    } else {
                        errorMessage = err.response.data.errors.message[0] || 'Error desconocido';
                    }
                    setError(`Error : ${errorMessage}`);
                } else {
                    setError('Error : No se pudo conectar con el servidor.');
                }
            } finally {
                setLoading(false);
            }
        },
        [fetchUsers]
    );

    return {
        users,
        loading,
        error,
        createUser,
        updateUser,
        deleteUser,
        fetchUsers,
    };
}
