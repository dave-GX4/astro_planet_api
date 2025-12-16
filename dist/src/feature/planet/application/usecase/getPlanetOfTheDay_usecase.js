"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class GetPlanetOfTheDayUseCase {
    constructor(planetRepository) {
        this.planetRepository = planetRepository;
    }
    async run() {
        return await this.planetRepository.getPlanetOfTheDay();
    }
}
exports.default = GetPlanetOfTheDayUseCase;
