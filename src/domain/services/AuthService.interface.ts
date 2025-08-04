import type { AuthResponseDto } from "../dtos/AuthResponseDto";
import type { LoginDto } from "../dtos/LoginDto";


export interface IAuthService {
    login(credentials: LoginDto): Promise<AuthResponseDto>;
    register(data: LoginDto & { name: string; type: 'admin' | 'user' }): Promise<void>;
}
