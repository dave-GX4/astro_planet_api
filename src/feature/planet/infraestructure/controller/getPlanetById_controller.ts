import { Request, Response } from "express";
import GetPlanetByIdUseCase from "../../application/usecase/getPlanetById_usecase";
import { plainToInstance } from "class-transformer";
import RequestPlanet from "../validator/requestPlanet";
import { validate } from "class-validator";

export default class GetPlanetByIdController {
    constructor(
        private readonly useCase: GetPlanetByIdUseCase
    ) {}

    async run(request: Request, response: Response) {
        try {
            const validator = plainToInstance(RequestPlanet, request.body);
            const errors = await validate(validator);
            if(errors.length > 0) {
                return response.status(400).json({
                    status: false,
                    message: "Error de validación en los datos enviados",
                    errors: errors.map(e => e.constraints)
                });
            }
            
            const result = await this.useCase.run(validator.id);
            return response.status(200).json(result);

        } catch (error) {
            return response.status(500).json({
                status: false,
                message: "Error al obtener el planeta",
                error: error
            });
        }
    }
}