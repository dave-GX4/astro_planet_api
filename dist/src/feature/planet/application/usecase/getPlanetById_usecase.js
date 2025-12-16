"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class GetPlanetByIdUseCase {
    constructor(planetRepository) {
        this.planetRepository = planetRepository;
    }
    async run(id) {
        return this.planetRepository.getPlanetById(id);
    }
}
exports.default = GetPlanetByIdUseCase;
