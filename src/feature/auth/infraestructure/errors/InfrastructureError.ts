import AppError from "./appError";

export default class InfrastructureError extends AppError {
    constructor(message: string) {
        super(message, 500);
    }
}