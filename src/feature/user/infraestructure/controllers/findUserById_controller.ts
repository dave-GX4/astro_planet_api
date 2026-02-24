import { Request, Response } from "express";
import FindUserByIdUseCase from "../../application/usecases/findUserById_usecase";
import RequestId from "../validator/requestId";
import { plainToInstance } from "class-transformer";
import { validate } from "class-validator";
import InvalidError from "../../domain/errors/invalidError";
import { ExistError } from "../../domain/errors/existErrors";

export default class FindUserByIdController {
    constructor(
        private readonly useCase: FindUserByIdUseCase
    ) { }

    async run(req: Request, res: Response) {
        try {
            
            if (!req.params) {
                return res.status(400).json({ message: "No parameters found" });
            }

            const dto = plainToInstance(RequestId, req.params);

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
            if (error instanceof InvalidError) {
                return res.status(400).json({
                    status: false,
                    message: error.message,
                });
            } else if (error instanceof ExistError) {
                return res.status(404).json({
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