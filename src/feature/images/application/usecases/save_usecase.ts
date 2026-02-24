import Image from "../../domain/entitie/image";
import ImageRepository from "../../domain/image_repository";
import ResponseGeneral from "../dto/responseGeneral";
import UuidServices from "../service/uuidServices";

export default class SaveUsecase {
    constructor(
        private readonly imageRepository: ImageRepository,
        private readonly uuidServices: UuidServices
    ) {}

    async run(url: string): Promise<ResponseGeneral> {
        const uuid =  await this.uuidServices.generate();

        const image : Image = {
            id: uuid,
            url
        };

        await this.imageRepository.save(image);

        return {
            message: 'Image saved successfully',
            status: true,
            data: { uuid, url }
        };
    }
}