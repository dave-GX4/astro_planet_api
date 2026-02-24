import { ExistError } from "../../domain/errors/existErrors";
import UserRepository from "../../domain/user_repository";
import ResponseProfile from "../dto/responseProfile";

export default class FindUserByIdUseCase {
    constructor(
        private readonly userRepository: UserRepository
    ) {}

    async run(id: string): Promise<ResponseProfile> {
        const user = await this.userRepository.findUserById(id);
        
        if (!user.id.getValue() && !user.name && !user.email.getValue()) {
            throw new ExistError("El usuario no encontro datos");
        }

        return {
            id: user.id.getValue(),
            name: user.name,
            email: user.email.getValue(),
            image: user.image,
            tags: user.tags.getValue(),
            constellation: user.constellation
        };
    }
}