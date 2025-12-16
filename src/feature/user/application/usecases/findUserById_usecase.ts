import User from "../../domain/entity/user";
import UserRepository from "../../domain/user_repository";

export default class FindUserByIdUseCase {
    constructor(
        private readonly userRepository: UserRepository
    ) {}

    async run(id: string): Promise<User> {
        const user = await this.userRepository.findUserById(id);
        
        return user;
    }
}