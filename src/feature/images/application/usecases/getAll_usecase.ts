import ImageRepository from "../../domain/image_repository";

export default class GetAllUsecase {
    constructor(private readonly imageRepository: ImageRepository) {}

    async run() {
        return await this.imageRepository.getAll();
    }
}