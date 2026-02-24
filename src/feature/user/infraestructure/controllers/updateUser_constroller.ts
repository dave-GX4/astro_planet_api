import { Request, Response } from "express";
import { plainToInstance } from "class-transformer";
import { validate } from "class-validator";
import { ExistError } from "../../domain/errors/existErrors";
import InvalidError from "../../domain/errors/invalidError";
import RequestData from "../validator/requesData";
import UpdateUserUseCase from "../../application/usecases/updateUser_usecase";

export default class UpdateUserController {
    constructor(
        private readonly useCase: UpdateUserUseCase
    ) { }

    async run(req: Request, res: Response) {
        try {
            const { id } = req.params;

            const dto = plainToInstance(RequestData, req.body);

            const errors = await validate(dto);

            if (errors.length > 0) {
                return res.status(400).json({
                    status: false,
                    message: "Error de validación en los datos enviados",
                    errors: errors.map(e => e.constraints)
                });
            }

            const result = await this.useCase.run(
                id,
                dto.name,
                dto.email,
                dto.tags,
                dto.constellation
            );

            return res.status(200).json(result);
        } catch (error) {
            if (error instanceof InvalidError) {
                return res.status(400).json({
                    status: false,
                    message: error.message,
                });
            }

            if (error instanceof ExistError) {
                return res.status(404).json({
                    status: false,
                    message: error.message,
                });
            }

            console.log(error);
            return res.status(500).json({
                status: false,
                message: "Error al actualizar el usuario",
                error: error
            });
        }
    }
}