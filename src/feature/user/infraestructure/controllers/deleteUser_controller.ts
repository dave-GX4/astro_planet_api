import { Request, Response } from "express";
import DeleteUserUseCase from "../../application/usecases/deleteUser_usecase";
import RequestId from "../validator/requestId";
import { plainToInstance } from "class-transformer";
import { validate } from "class-validator";
import { ExistError } from "../../domain/errors/existErrors";
import InvalidError from "../../domain/errors/invalidError";

export default class DeleteUserController {

    constructor(
        private readonly useCase: DeleteUserUseCase
    ) { }

    async run(req: Request, res: Response) {
        try {
            const dto = plainToInstance(RequestId, req.body);

            const errors = await validate(dto);

            if (errors.length > 0) {
                return res.status(400).json({
                    status: false,
                    message: "Error de validación en los datos enviados",
                    errors: errors.map(e => e.constraints)
                });
            }

            await this.useCase.run(dto.id);

            return res.status(200).json({
                status: true,
                message: "Usuario eliminado correctamente",
            });
        } catch (error) {
            if (error instanceof ExistError) {
                return res.status(404).json({
                    status: false,
                    message: error.message,
                });
            } else if (error instanceof InvalidError) {
                return res.status(400).json({
                    status: false,
                    message: error.message,
                });
            }

            console.log(error);
            return res.status(500).json({
                status: false,
                message: "Error al eliminar el usuario",
                error: error
            });
        }
    }
}