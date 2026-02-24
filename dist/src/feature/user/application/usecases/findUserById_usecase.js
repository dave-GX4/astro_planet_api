"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const existErrors_1 = require("../../domain/errors/existErrors");
class FindUserByIdUseCase {
    constructor(userRepository) {
        this.userRepository = userRepository;
    }
    async run(id) {
        const user = await this.userRepository.findUserById(id);
        if (!user.id.getValue() && !user.name && !user.email.getValue()) {
            throw new existErrors_1.ExistError("El usuario no encontro datos");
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
exports.default = FindUserByIdUseCase;
