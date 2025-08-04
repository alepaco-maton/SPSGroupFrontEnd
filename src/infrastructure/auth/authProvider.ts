import type { AuthResponseDto } from '../../domain/dtos/AuthResponseDto';
import type { LoginDto } from '../../domain/dtos/LoginDto';
import axiosInstance from '../api/axios.instance';
import { saveToken, saveRefreshToken, removeToken, removeRefreshToken } from './tokenStorage';

const AUTH_URL = '/auth';

export const authProvider = {
    async login(credentials: LoginDto): Promise<AuthResponseDto> {
        const response = await axiosInstance.post<AuthResponseDto>(`${AUTH_URL}/login`, credentials);
        saveToken(response.data.accessToken);
        saveRefreshToken(response.data.refreshToken);
        return response.data;
    },

    async logout(): Promise<void> {
        removeToken();
        removeRefreshToken();
    },

    async register(data: { name: string; email: string; password: string; type: 'admin' | 'user' }): Promise<void> {
        await axiosInstance.post(`${AUTH_URL}/register`, data);
    },

    getToken(): string | null {
        return localStorage.getItem('accessToken');
    },

    isAuthenticated(): boolean {
        return Boolean(localStorage.getItem('accessToken'));
    },
};
