import Planet from "../../domain/entitie/planet";
import PlanetRepository from "../../domain/planet_repository";
import ResponseCreate from "../dto/responseCreate";
import UuidServices from "../services/uuidServices";

export default class CreatePlanetUseCase {
    constructor(
        private readonly planetRepository: PlanetRepository,
        private readonly uuidService: UuidServices
    ) {}

    async run(name: string, description: string, category: string, typePlanet: string, radius: number, gravity: number, temperature: number, atmosphere: string): Promise<ResponseCreate> {
        const id = await this.uuidService.generate();

        const newPlanet: Planet = {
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