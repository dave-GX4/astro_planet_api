import MoomRepository from "../../domain/moom_repository";
import Moom from "../../domain/entitie/moom";

export default class GetOneUseCase {
    constructor(private readonly moomRepository: MoomRepository) {}
    async run(id: string): Promise<Moom> {
        const result = this.moomRepository.getOne(id);

        return result;
    }
}