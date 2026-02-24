"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const uuid_1 = __importDefault(require("../../domain/entitie/valueObjects/uuid"));
const email_1 = __importDefault(require("../../domain/entitie/valueObjects/email"));
const password_1 = __importDefault(require("../../domain/entitie/valueObjects/password"));
class CreateUserUseCase {
    constructor(repository, uuidService, encryptService) {
        this.repository = repository;
        this.uuidService = uuidService;
        this.encryptService = encryptService;
    }
    async run(name, email, password) {
        const uuid = this.uuidService.generate();
        const passwordValue = password_1.default.validated(password);
        const uuidVO = uuid_1.default.validate(uuid);
        const emailVO = email_1.default.validated(email);
        const hashedPassword = await this.encryptService.hash(passwordValue.getValue());
        const passwordVO = password_1.default.convert(hashedPassword);
        const user = {
            id: uuidVO,
            name,
            email: emailVO,
            password: passwordVO
        };
        await this.repository.createUser(user);
        return {
            status: true,
            message: 'Usuario creado exitosamente',
        };
    }
}
exports.default = CreateUserUseCase;
