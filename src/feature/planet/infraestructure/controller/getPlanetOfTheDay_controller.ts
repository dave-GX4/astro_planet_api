import { Request, Response } from "express"; 
import GetPlanetOfTheDayUseCase from "../../application/usecase/getPlanetOfTheDay_usecase";

export default class GetPlanetOfTheDayController {
    
    constructor(private readonly getPlanetOfTheDayUseCase: GetPlanetOfTheDayUseCase) {}

    async run(req: Request, res: Response): Promise<void> {
        try {
            const planet = await this.getPlanetOfTheDayUseCase.run();
            res.status(200).json(planet);

        } catch (error) {
            const errorMessage = error instanceof Error ? error.message : "Unknown error";
            
            if (errorMessage.includes("No planets available")) {
                res.status(404).json({ error: errorMessage });
            } else {
                console.error("Error in GetPlanetOfTheDayController:", error);
                res.status(500).json({ 
                    error: "Internal Server Error",
                    details: errorMessage 
                });
            }
        }
    }
}