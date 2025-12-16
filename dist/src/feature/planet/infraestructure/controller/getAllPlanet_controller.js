"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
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
            return response.status(500).json({
                status: false,
                message: "Error al obtener los planetas",
                error: error
            });
        }
    }
}
exports.default = GetAllPlanetController;
