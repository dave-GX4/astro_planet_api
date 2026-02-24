import Uuid from "../../domain/entity/valueObjects/uuid";
import UserRepository from "../../domain/user_repository";
import ResponseGeneral from "../dto/responseGeneral";

export default class ChangeImageUseCase {
    constructor(
        private readonly userRepository: UserRepository
    ) {}

    async run(id: string, image: string): Promise<ResponseGeneral> {
        const uuidVO = Uuid.validate(id);
        const userImage = image;

        await this.userRepository.changeImage(uuidVO.getValue(), userImage);

        return {
            status: true,
            message: "Imagen cambiada correctamente",
        };
    }
}