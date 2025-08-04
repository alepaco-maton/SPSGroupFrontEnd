import type { CreateUserDto } from '../../domain/dtos/CreateUserDto';
import type { UpdateUserDto } from '../../domain/dtos/UpdateUserDto';
import type { UserResponseDto } from '../../domain/dtos/UserResponseDto';
import axiosInstance from './axios.instance';

export const userApi = {
    async getAll(): Promise<UserResponseDto[]> {
        const response = await axiosInstance.get('/users');
        return response.data;
    },

    async create(data: CreateUserDto): Promise<void> {
        await axiosInstance.post('/users', data);
    },

    async update(id: string, data: UpdateUserDto): Promise<UserResponseDto> {
        const response = await axiosInstance.put(`/users/${id}`, data);
        return response.data;
    },

    async delete(id: string): Promise<void> {
        await axiosInstance.delete(`/users/${id}`);
    },
};
