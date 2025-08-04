import type { UpdateUserDto } from "../../domain/dtos/UpdateUserDto";
import type { User } from "../../domain/entities/User";
import type { IUserRepository } from "../../domain/repositories/IUserRepository";

export class UpdateUserUseCase {
    constructor(private readonly userRepository: IUserRepository) { }

    async execute(id: string, data: UpdateUserDto): Promise<User> {
        return await this.userRepository.update(id, data);
    }
}
