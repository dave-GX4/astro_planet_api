"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const planetExistError_1 = require("../errors/planetExistError");
class GetAllPlanetController {
    constructor(useCase) {
        this.useCase = useCase;
    }
    async run(request, response) {
        try {
            const result = await this.useCase.run();
            return response.status(200).json(result);
        }
        catch (error) {
            if (error instanceof planetExistError_1.PlanetExistError) {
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
exports.default = GetAllPlanetController;
