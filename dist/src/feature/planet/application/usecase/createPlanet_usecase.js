"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class CreatePlanetUseCase {
    constructor(planetRepository, uuidService) {
        this.planetRepository = planetRepository;
        this.uuidService = uuidService;
    }
    async run(name, description, category, typePlanet, radius, gravity, temperature, atmosphere) {
        const id = await this.uuidService.generate();
        const newPlanet = {
            id: id,
            name: name,
            description: description,
            category: category,
            typePlanet: typePlanet,
            radius: radius,
            gravity: gravity,
            temperature: temperature,
            atmosphere: atmosphere,
        };
        await this.planetRepository.addPlanet(newPlanet);
        return {
            status: true,
            message: "Planet created successfully",
        };
    }
}
exports.default = CreatePlanetUseCase;
