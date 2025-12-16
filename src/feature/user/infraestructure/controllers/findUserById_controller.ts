import { Request, Response } from "express";
import FindUserByIdUseCase from "../../application/usecases/findUserById_usecase";
import RequestUser from "../validator/requestUser";
import { plainToInstance } from "class-transformer";
import { validate } from "class-validator";
import InvalidError from "../../domain/errors/invalidError";

export default class FindUserByIdController {
    constructor(
        private readonly useCase: FindUserByIdUseCase
    ) {}

    async run(req: Request, res: Response) {
        try {
            const dto = plainToInstance(RequestUser, req.body);

            const errors = await validate(dto);

            if (errors.length > 0) {
                return res.status(400).json({
                    status: false,
                    message: "Error de validación en los datos enviados",
                    errors: errors.map(e => e.constraints)
                });
            }

            const result = await this.useCase.run(dto.id);

            return res.status(200).json(result);
        } catch (error) {
            if(error instanceof InvalidError) {
                return res.status(400).json({
                    status: false,
                    message: error.message,
                });
            }
            
            console.log(error);

            return res.status(500).json({
                status: false,
                message: "Error al buscar el usuario",
                error: error
            });
        }
    }
}