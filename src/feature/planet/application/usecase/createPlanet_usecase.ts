import Planet from "../../domain/entitie/planet";
import PlanetRepository from "../../domain/planet_repository";
import ResponseCreate from "../dto/responseCreate";
import UuidServices from "../services/uuidServices";

export default class CreatePlanetUseCase {
    constructor(
        private readonly planetRepository: PlanetRepository,
        private readonly uuidService: UuidServices
    ) {}

    async run(name: string, description: string, image: string, category: string, typePlanet: string, radius: number, gravity: number, temperature: number, atmosphere: string, day_length: number, planet_number: number, moon_count: number): Promise<ResponseCreate> {
        const id = await this.uuidService.generate();

        const newPlanet: Planet = {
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