import { Request, Response } from "express"; 
import GetPlanetOfTheDayUseCase from "../../application/usecase/getPlanetOfTheDay_usecase";
import { PlanetExistError } from "../errors/planetExistError";

export default class GetPlanetOfTheDayController {
    
    constructor(private readonly getPlanetOfTheDayUseCase: GetPlanetOfTheDayUseCase) {}

    async run(req: Request, res: Response): Promise<void> {

        try {
            const planet = await this.getPlanetOfTheDayUseCase.run();
            res.status(200).json(planet);

        } catch (error) {
            if(error instanceof PlanetExistError){
                res.status(404).json({ error: error.message });
            }
            res.status(500).json({ 
                status: false,
                message: "Error al obtener el planeta",
                error: error
            });
        }
    }
}