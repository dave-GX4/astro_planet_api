import AppError from "./appError";

export default class DatabaseOperationError extends AppError {
    constructor(originalError: unknown) {
        console.error("DB ERROR DETAILS:", originalError); 
        super("Error interno al procesar la solicitud en base de datos", 500);
    }
}