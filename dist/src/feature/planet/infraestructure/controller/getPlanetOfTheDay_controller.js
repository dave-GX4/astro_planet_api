"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const planetExistError_1 = require("../errors/planetExistError");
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
            if (error instanceof planetExistError_1.PlanetExistError) {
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
exports.default = GetPlanetOfTheDayController;
