import type { CreateUserDto } from "../../domain/dtos/CreateUserDto";
import type { IAuthService } from "../../domain/services/AuthService.interface";

export class RegisterUserUseCase {
    constructor(private readonly authService: IAuthService) { }

    async execute(data: CreateUserDto): Promise<void> {
        await this.authService.register(data);
    }
}
