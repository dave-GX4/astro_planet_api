import Planet from "../../domain/entitie/planet";
import PlanetRepository from "../../domain/planet_repository";

export default class GetPlanetByIdUseCase {
    constructor(
        private readonly planetRepository: PlanetRepository
    ) {}

    async run(id: string): Promise<Planet> {
        return this.planetRepository.getPlanetById(id);
    }
}