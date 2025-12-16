"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const uuid_1 = __importDefault(require("../../domain/entitie/valueObjects/uuid"));
const email_1 = __importDefault(require("../../domain/entitie/valueObjects/email"));
class CreateUserUseCase {
    constructor(repository, uuidService, encryptService) {
        this.repository = repository;
        this.uuidService = uuidService;
        this.encryptService = encryptService;
    }
    async run(name, email, password) {
        const uuid = this.uuidService.generate();
        const hashedPassword = await this.encryptService.hash(password);
        const uuidValue = uuid_1.default.validate(uuid);
        const emailValue = email_1.default.isValid(email);
        const user = {
            id: uuidValue,
            name,
            email: emailValue,
            password: hashedPassword
        };
        await this.repository.createUser(user);
        return {
            status: true,
            message: 'User created successfully',
        };
    }
}
exports.default = CreateUserUseCase;
