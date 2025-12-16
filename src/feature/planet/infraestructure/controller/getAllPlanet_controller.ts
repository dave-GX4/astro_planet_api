import { Request, Response } from "express";
import GetAllPlanetsUseCase from "../../application/usecase/getAllPlanets_usecase";

export default class GetAllPlanetController {
    constructor(
        private readonly useCase: GetAllPlanetsUseCase
    ) {}

    async run(request: Request, response: Response) {
        try {
            const result = await this.useCase.run();

            return response.status(200).json(result);
            
        } catch (error) {
            return response.status(500).json({
                status: false,
                message: "Error al obtener los planetas",
                error: error
            });
        }
    }
}