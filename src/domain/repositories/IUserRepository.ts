import type { CreateUserDto } from "../dtos/CreateUserDto";
import type { UpdateUserDto } from "../dtos/UpdateUserDto";
import type { User } from "../entities/User";


export interface IUserRepository {
    getAll(): Promise<User[]>;
    getById(id: string): Promise<User | null>;
    getByEmail(email: string): Promise<User | null>;
    create(user: CreateUserDto): Promise<User>;
    update(id: string, user: UpdateUserDto): Promise<User>;
    delete(id: string): Promise<void>;
}
