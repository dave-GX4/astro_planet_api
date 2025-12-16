import Planet from "../../domain/entitie/planet";
import PlanetRepository from "../../domain/planet_repository";

export default class GetAllPlanetsUseCase {
    constructor(private readonly planetRepository: PlanetRepository) {}

    async run(): Promise<Planet[]> {
        return await this.planetRepository.getAllPlanetsRandoms();
    }
}