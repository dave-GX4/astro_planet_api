import UserRepository from "../../domain/auth_repository";
import InvalidError from "../../domain/errors/invalidError";
import ResponseUser from "../dto/resposeUser";
import EncryptService from "../service/encryptService";

export default class VerifyUserUseCase {
    constructor(
        private readonly repository: UserRepository,
        private readonly encryptService: EncryptService,
    ) { }

    async run(email: string, password: string): Promise<ResponseUser> {
        const user = await this.repository.findUserByEmail(email);
        if (!user) {
            throw new Error('User not found');
        }

        if (user.email.value !== email) {
            throw new InvalidError('Invalid email');
        }

        const isPasswordValid = await this.encryptService.compare(password, user.password);
        if (!isPasswordValid) {
            throw new InvalidError('Invalid password');
        }

        return {
            status: true,
            message: 'User verified successfully',
        };
    }
}