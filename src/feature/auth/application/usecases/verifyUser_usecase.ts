import UserRepository from "../../domain/auth_repository";
import InvalidError from "../../domain/errors/invalidError";
import ResponseLogin from "../dto/resposeLogin";
import EncryptService from "../service/encryptService";

export default class VerifyUserUseCase {
    constructor(
        private readonly repository: UserRepository,
        private readonly encryptService: EncryptService,
    ) { }

    async run(email: string, password: string): Promise<ResponseLogin> {
        const user = await this.repository.findUserByEmail(email);
        if (!user) {
            throw new Error('Usuario no encontrado');
        } 

        const isPasswordValid = await this.encryptService.compare(password, user.password.getValue());
        if (!isPasswordValid) {
            throw new InvalidError('Contraseña invalida');
        }

        return {
            id: user.id.getValue(),
            status: true,
            message: 'Usuario verificado exitosamente',
        };
    }
}