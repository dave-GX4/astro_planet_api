"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class CreatePlanetUseCase {
    constructor(planetRepository, uuidService) {
        this.planetRepository = planetRepository;
        this.uuidService = uuidService;
    }
    async run(name, description, image, category, typePlanet, radius, gravity, temperature, atmosphere, day_length, planet_number, moon_count) {
        const id = await this.uuidService.generate();
        const newPlanet = {
            id: id,
            name: name,
            description: description,
            image: image,
            category: category,
            typePlanet: typePlanet,
            radius: radius,
            gravity: gravity,
            temperature: temperature,
            atmosphere: atmosphere,
            day_length: day_length,
            planet_number: planet_number,
            moon_count: moon_count,
        };
        await this.planetRepository.addPlanet(newPlanet);
        return {
            status: true,
            message: "Planet created successfully",
        };
    }
}
exports.default = CreatePlanetUseCase;
