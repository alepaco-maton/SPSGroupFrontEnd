export interface CreateUserDto {
    name: string;
    email: string;
    password: string;
    type: 'admin' | 'user';
}
