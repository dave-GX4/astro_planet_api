import User from "../../domain/entitie/user";
import Uuid from "../../domain/entitie/valueObjects/uuid";
import UserRepository from "../../domain/auth_repository";
import UuidService from "../service/uuidService";
import EncryptService from "../service/encryptService";
import ResponseRegistre from "../dto/responseRegistre";
import Email from "../../domain/entitie/valueObjects/email";
import Password from "../../domain/entitie/valueObjects/password";

export default class CreateUserUseCase {
    constructor(
        private readonly repository: UserRepository,
        private readonly uuidService: UuidService,
        private readonly encryptService: EncryptService
    ) { }

    async run(name: string, email: string, password: string): Promise<ResponseRegistre> {
        const uuid = this.uuidService.generate();

        const passwordValue = Password.validated(password);
        const uuidVO = Uuid.validate(uuid);
        const emailVO = Email.validated(email);

        const hashedPassword = await this.encryptService.hash(passwordValue.getValue());

        const passwordVO = Password.convert(hashedPassword);    

        const user: User = {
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