import Uuid from "../../domain/entity/valueObjects/uuid";
import UserRepository from "../../domain/user_repository";

export default class DeleteUserUseCase {
    
    constructor(private readonly userRepository: UserRepository) {}

    async run(id: string): Promise<void> {
        const UuidVO = Uuid.validate(id);

        await this.userRepository.deleteUser(UuidVO.getValue());
    }
}