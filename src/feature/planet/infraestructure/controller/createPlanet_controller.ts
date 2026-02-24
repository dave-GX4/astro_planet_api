import { Request, Response } from "express";
import CreatePlanetUseCase from "../../application/usecase/createPlanet_usecase";
import { plainToInstance } from "class-transformer";
import RequestRegister from "../validator/requestResgistre";
import { validate } from "class-validator";

export default class CreatePlanetController {
    constructor(
        private readonly useCase: CreatePlanetUseCase
    ) {}

    async run(request: Request, response: Response) {
        try {
            const dto = plainToInstance(RequestRegister, request.body);
            const errors = await validate(dto);
            if(errors.length > 0) {
                return response.status(400).json({
                    status: false,
                    message: "Error de validación en los datos enviados",
                    errors: errors.map(e => e.constraints)
                });
            }

            const result = await this.useCase.run(dto.name, dto.description, dto.image, dto.category, dto.typePlanet, dto.radius, dto.gravity, dto.temperature, dto.atmosphere, dto.day_length, dto.planet_number, dto.moon_count);

            return response.status(200).json(result);
        } catch (error) {
            return response.status(500).json({
                status: false,
                message: "Error al crear el planeta",
                error: error
            });
        }
    }
}
