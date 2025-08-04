export interface UpdateUserDto {
    name: string;
    email: string;
    password: string;
    type: 'admin' | 'user';
}
