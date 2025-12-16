import User from "../../domain/entitie/user";
import Uuid from "../../domain/entitie/valueObjects/uuid";
import UserRepository from "../../domain/auth_repository";
import UuidService from "../service/uuidService";
import EncryptService from "../service/encryptService";
import ResponseUser from "../dto/resposeUser";
import Email from "../../domain/entitie/valueObjects/email";

export default class CreateUserUseCase {
    constructor(
        private readonly repository: UserRepository,
        private readonly uuidService: UuidService,
        private readonly encryptService: EncryptService
    ) { }

    async run(name: string, email: string, password: string): Promise<ResponseUser> {
        const uuid = this.uuidService.generate();

        const hashedPassword = await this.encryptService.hash(password);

        const uuidValue = Uuid.validate(uuid);
        const emailValue = Email.isValid(email);

        const user: User = {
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