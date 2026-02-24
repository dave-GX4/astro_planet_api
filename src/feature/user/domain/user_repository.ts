import User from "./entity/user";

export default interface UserRepository {
    findUserById(id: string): Promise<User>;
    deleteUser(id: string): Promise<void>;
    changePassword(email: string, password: string): Promise<void>;
    changeImage(id: string, image: string): Promise<void>;
    update(id: string, name: string, email: string, tags: string[], constellation: string): Promise<void>;
    findUserByEmail(email: string): Promise<User>;
}