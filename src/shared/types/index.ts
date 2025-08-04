export type UserType = 'admin' | 'user';

export interface ApiError {
    statusCode: number;
    message: string;
    errors?: Array<{ code: string; message: string }>;
}
