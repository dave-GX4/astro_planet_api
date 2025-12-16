"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class FindUserByIdUseCase {
    constructor(userRepository) {
        this.userRepository = userRepository;
    }
    async run(id) {
        const user = await this.userRepository.findUserById(id);
        return user;
    }
}
exports.default = FindUserByIdUseCase;
