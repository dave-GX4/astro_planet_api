import { Request, Response } from "express";
import GetAllPlanetsUseCase from "../../application/usecase/getAllPlanets_usecase";
import { PlanetExistError } from "../errors/planetExistError";

export default class GetAllPlanetController {
    constructor(
        private readonly useCase: GetAllPlanetsUseCase
    ) {}

    async run(request: Request, response: Response) {
        try {
            const result = await this.useCase.run();

            return response.status(200).json(result);
            
        } catch (error) {
            if(error instanceof PlanetExistError){
                return response.status(404).json({ error: error.message });
            }
            return response.status(500).json({
                status: false,
                message: "Error al obtener los planetas",
                error: error
            });
        }
    }
}