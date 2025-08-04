export interface UserResponseDto {
    id: string;
    name: string;
    email: string;
    type: 'admin' | 'user';
}

export interface UserInfoDto {
    id: string;
    email: string;
    type: 'admin' | 'user';
}
