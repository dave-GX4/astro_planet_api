import User from "./entity/user";

export default interface UserRepository {
    findUserById(id: string): Promise<User>;
}