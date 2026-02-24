import ChangePasswordUseCase from "../../application/usecases/changePassword_usecase";
import InvalidError from "../../domain/errors/invalidError";
import { Request, Response } from "express";
import RequestPassword from "../validator/requestPassword";
import { plainToInstance } from "class-transformer";
import { validate } from "class-validator";
import { ExistError } from "../../domain/errors/existErrors";

export default class ChangePasswordController {
    constructor(
        private readonly useCase: ChangePasswordUseCase
    ) { }

    async run(req: Request, res: Response) {
        try {
            const dto = plainToInstance(RequestPassword, req.body);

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
                message: "Error al cambiar la contraseña",
                error: error
            });
        }
    }
}