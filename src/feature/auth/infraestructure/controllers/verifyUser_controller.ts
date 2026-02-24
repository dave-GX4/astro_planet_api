import { Request, Response } from "express";
import VerifyUserUseCase from "../../application/usecases/verifyUser_usecase";
import { plainToInstance } from "class-transformer";
import RequestLogin from "../validatorDTO/requestLogin";
import { validate } from "class-validator";
import AppError from "../errors/appError";
import InvalidError from "../../domain/errors/invalidError";
import UserAlreadyExistsError from "../errors/UserAlreadyExistsError";

export default class VerifyUserController {
    constructor(
        private readonly useCase: VerifyUserUseCase,
    ) { }

    async run(req: Request, res: Response) {
        try {
            const dto = plainToInstance(RequestLogin, req.body);
            const errors = await validate(dto);

            if (errors.length > 0) {
                return res.status(400).json({ 
                    status: false,
                    message: "Error de validación en los datos enviados", 
                    errors: errors.map(e => e.constraints)
                });
            }

            const result = await this.useCase.run(dto.email, dto.password);

            return res.status(200).json(result);
        } catch (error) {

            if (error instanceof AppError) {
                return res.status(error.statusCode).json({
                    status: false,
                    message: error.message, 
                });
            }else if(error instanceof InvalidError){
                return res.status(400).json({
                    status: false,
                    message: error.message, 
                });
            }else if(error instanceof UserAlreadyExistsError){
                return res.status(409).json({
                    status: false,
                    message: error.message, 
                });
            }
            console.error("Error No Controlado:", error);
            
            return res.status(500).json({
                status: false,
                message: "Error interno inesperado en el servidor",
                details: error instanceof Error ? error.message : "Error desconocido"
            });
        }
    }
}