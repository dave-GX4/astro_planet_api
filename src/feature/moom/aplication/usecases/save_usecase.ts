import Moom from "../../domain/entitie/moom";
import MoomRepository from "../../domain/moom_repository";
import ResponseGeneral from "../dto/responseGeneral";
import UuidServices from "../services/uuidServices";

export default class SaveUseCase {
    constructor(
        private readonly moomRepository: MoomRepository, 
        private readonly uuidService: UuidServices
    ) {}

    async run(moom: Moom): Promise<ResponseGeneral> {
        const uuid = await this.uuidService.generate();
        
        const moomSave = {
            id: uuid,
            name: moom.name,
            image: moom.image,
            category: moom.category,
            typeMoom: moom.typeMoom,
            planetOrbit: moom.planetOrbit,
            description: moom.description,
            radius: moom.radius,
            gravity: moom.gravity,
            temperature: moom.temperature,
            atmosphere: moom.atmosphere,
            planetId: moom.planetId
        };

        await this.moomRepository.save(moomSave);

        return {
            status: true,
            message: "Luna guardada exitosamente",
        };
    }
}