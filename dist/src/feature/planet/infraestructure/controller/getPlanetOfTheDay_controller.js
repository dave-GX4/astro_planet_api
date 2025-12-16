"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class GetPlanetOfTheDayController {
    constructor(getPlanetOfTheDayUseCase) {
        this.getPlanetOfTheDayUseCase = getPlanetOfTheDayUseCase;
    }
    async run(req, res) {
        try {
            const planet = await this.getPlanetOfTheDayUseCase.run();
            res.status(200).json(planet);
        }
        catch (error) {
            const errorMessage = error instanceof Error ? error.message : "Unknown error";
            if (errorMessage.includes("No planets available")) {
                res.status(404).json({ error: errorMessage });
            }
            else {
                console.error("Error in GetPlanetOfTheDayController:", error);
                res.status(500).json({
                    error: "Internal Server Error",
                    details: errorMessage
                });
            }
        }
    }
}
exports.default = GetPlanetOfTheDayController;
