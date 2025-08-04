import axios, { AxiosError } from 'axios';

interface ErrorDetails {
    code: string;
    message: string;
}

export class ApiError extends Error {
    public statusCode: number;
    public errors: ErrorDetails[];

    constructor(statusCode: number, errors: ErrorDetails[], message: string) {
        super(message);
        this.statusCode = statusCode;
        this.errors = errors;
    }
}

export const handleError = (error: unknown): never => {
    if (axios.isAxiosError(error)) {
        const axiosError = error as AxiosError<any>;

        if (axiosError.response) {
            const statusCode = axiosError.response.status;
            const data = axiosError.response.data;

            if (data && data.errors) {
                throw new ApiError(statusCode, data.errors, data.message || 'Error en la API');
            } else {
                throw new ApiError(statusCode, [], axiosError.message);
            }
        }
    }

    throw new Error('Error inesperado');
};
