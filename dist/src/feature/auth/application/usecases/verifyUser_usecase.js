"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const invalidError_1 = __importDefault(require("../../domain/errors/invalidError"));
class VerifyUserUseCase {
    constructor(repository, encryptService) {
        this.repository = repository;
        this.encryptService = encryptService;
    }
    async run(email, password) {
        const user = await this.repository.findUserByEmail(email);
        if (!user) {
            throw new Error('User not found');
        }
        if (user.email.value !== email) {
            throw new invalidError_1.default('Invalid email');
        }
        const isPasswordValid = await this.encryptService.compare(password, user.password);
        if (!isPasswordValid) {
            throw new invalidError_1.default('Invalid password');
        }
        return {
            status: true,
            message: 'User verified successfully',
        };
    }
}
exports.default = VerifyUserUseCase;
