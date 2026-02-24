import Email from "../../domain/entity/valueObjects/email";
import Tag from "../../domain/entity/valueObjects/tags";
import Uuid from "../../domain/entity/valueObjects/uuid";
import { ExistError } from "../../domain/errors/existErrors";
import UserRepository from "../../domain/user_repository";
import ResponseGeneral from "../dto/responseGeneral";


export default class UpdateUserUseCase {
    constructor(
        private readonly repository: UserRepository
    ) { }

    async run(
        id: string, 
        name?: string, 
        email?: string, 
        tags?: string[], 
        constelation?: string
    ): Promise<ResponseGeneral> {
        const uuidVO = Uuid.validate(id);

        const currentUser = await this.repository.findUserById(uuidVO.getValue());

        if (!currentUser) {
            throw new ExistError("El usuario no existe");
        }

        let finalEmailValue = currentUser.email.getValue();
        if (email) {
            finalEmailValue = Email.validated(email).getValue();
        }

        let finalTagValue = currentUser.tags.getValue();
        if (tags) {
            finalTagValue = Tag.validated(tags).getValue();
        }

        const finalName = name ?? currentUser.name;
        const finalConstellation = constelation ?? currentUser.constellation;

        await this.repository.update(
            uuidVO.getValue(),
            finalName,
            finalEmailValue,
            finalTagValue,
            finalConstellation
        );

        return {
            status: true,
            message: "Usuario actualizado correctamente",
        };
    }
}