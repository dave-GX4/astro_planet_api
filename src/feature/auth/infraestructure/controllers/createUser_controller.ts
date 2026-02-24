import { Request, Response } from "express";
import CreateUserUseCase from "../../application/usecases/createUser_usecase";
import RequestRegistre from "../validatorDTO/resquestRegistre";
import { plainToInstance } from "class-transformer";
import { validate } from "class-validator";
import AppError from "../errors/appError";
import InvalidError from "../../domain/errors/invalidError";

export default class CreateUserController {
    constructor(
        private readonly createUseCase: CreateUserUseCase
    ){}

    async run(req: Request, res: Response){
        try {
            const dto = plainToInstance(RequestRegistre, req.body);
        
            const errors = await validate(dto);

            if (errors.length > 0) {
                return res.status(400).json({ 
                    status: false,
                    message: "Error de validación en los datos enviados", 
                    errors: errors.map(e => e.constraints)
                });
            }

            const result = await this.createUseCase.run(
                dto.name,
                dto.email,
                dto.password
            )

            return res.status(201).json(result);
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