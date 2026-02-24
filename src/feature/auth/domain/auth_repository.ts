import User from "./entitie/user";

export default interface UserRepository {
    createUser(user: User): Promise<void>;
    findUserByEmail(email: string): Promise<User | null>;
}