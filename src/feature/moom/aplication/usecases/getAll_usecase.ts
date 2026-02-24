import Moom from "../../domain/entitie/moom";
import MoomRepository from "../../domain/moom_repository";

export default class GetAllUseCase {
    constructor(private readonly moomRepository: MoomRepository) {}

    async run(): Promise<Moom[]> {
        return this.moomRepository.getAll();
    }
}