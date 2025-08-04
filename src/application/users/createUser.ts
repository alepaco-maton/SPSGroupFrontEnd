import type { CreateUserDto } from "../../domain/dtos/CreateUserDto";
import type { User } from "../../domain/entities/User";
import type { IUserRepository } from "../../domain/repositories/IUserRepository";

export class CreateUserUseCase {
    constructor(private readonly userRepository: IUserRepository) { }

    async execute(data: CreateUserDto): Promise<User> {
        return await this.userRepository.create(data);
    }
}
