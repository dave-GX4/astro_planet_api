"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class GetAllPlanetsUseCase {
    constructor(planetRepository) {
        this.planetRepository = planetRepository;
    }
    async run() {
        return await this.planetRepository.getAllPlanetsRandoms();
    }
}
exports.default = GetAllPlanetsUseCase;
