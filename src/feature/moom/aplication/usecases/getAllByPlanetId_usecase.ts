import Moom from "../../domain/entitie/moom";
import MoomRepository from "../../domain/moom_repository";
import ResponseFailed from "../dto/responseFailed";

export default class GetAllByPlanetIdUseCase {
    constructor(
        private readonly moomRepository: MoomRepository
    ) {}

    async run(id: string): Promise<Moom[] | ResponseFailed> {
        const result = await this.moomRepository.getAllByPlanetId(id);

        if(!result){
            return {
                message: "No se encontraron lunas",
                status: false
            };
        }

        return result;
    }
}