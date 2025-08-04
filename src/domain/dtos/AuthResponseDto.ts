import type { UserInfoDto } from "./UserResponseDto";

export interface AuthResponseDto {
    accessToken: string;
    expiresIn: number;
    refreshToken: string;
    tokenType: 'Bearer';
    user: UserInfoDto;
}
