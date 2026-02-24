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
            throw new Error('Usuario no encontrado');
        }
        const isPasswordValid = await this.encryptService.compare(password, user.password.getValue());
        if (!isPasswordValid) {
            throw new invalidError_1.default('Contraseña invalida');
        }
        return {
            id: user.id.getValue(),
            status: true,
            message: 'Usuario verificado exitosamente',
        };
    }
}
exports.default = VerifyUserUseCase;
