import type { AuthResponseDto } from "../../domain/dtos/AuthResponseDto";
import type { LoginDto } from "../../domain/dtos/LoginDto";
import type { IAuthService } from "../../domain/services/AuthService.interface";

export class LoginUserUseCase {
    constructor(private readonly authService: IAuthService) { }

    async execute(credentials: LoginDto): Promise<AuthResponseDto> {
        return await this.authService.login(credentials);
    }
}
