import AppError from "./appError";

export default class UserAlreadyExistsError extends AppError {
    constructor(email: string) {
        super(`El email ${email} ya está registrado`, 409);
    }
}