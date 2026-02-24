import Email from "../../domain/entity/valueObjects/email";
import Password from "../../domain/entity/valueObjects/password";
import UserRepository from "../../domain/user_repository";
import { ExistError } from "../../domain/errors/existErrors";
import ResponseGeneral from "../dto/responseGeneral";


export default class ChangePasswordUseCase {
    constructor(
        private readonly repository: UserRepository
    ) { }

    async run(email: string, password: string): Promise<ResponseGeneral> {
        const emailVO = Email.validated(email);
        const passwordVO = Password.validated(password);


        const userExists = await this.repository.findUserByEmail(emailVO.getValue());
        if (!userExists) throw new ExistError("Usuario no encontrado");

        await this.repository.changePassword(
            emailVO.getValue(),
            passwordVO.getValue()
        );

        return {
            status: true,
            message: "Contraseña cambiada exitosamente"
        };
    }
}