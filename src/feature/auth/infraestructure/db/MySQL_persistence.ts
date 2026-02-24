import { Pool, RowDataPacket } from "mysql2/promise";
import AuthRepository from "../../domain/auth_repository";
import UserAlreadyExistsError from "../errors/UserAlreadyExistsError";
import DatabaseOperationError from "../errors/DatabaseOperationError";
import User from "../../domain/entitie/user";
import Uuid from "../../domain/entitie/valueObjects/uuid";
import Email from "../../domain/entitie/valueObjects/email";
import Password from "../../domain/entitie/valueObjects/password";

export default class MySQLPersistence implements AuthRepository {
    constructor(
        private readonly pool: Pool
    ) { }

    async createUser(user: User): Promise<void> {
        const query = "INSERT INTO users (id_user, name_user, email, password) VALUES (?, ?, ?, ?)";

        const values = [
            user.id.getValue(),
            user.name,
            user.email.getValue(),
            user.password.getValue()
        ];

        try {
            await this.pool.execute(query, values);

        } catch (error) {
            const mysqlError = error as { code?: string, message?: string };

            if (mysqlError.code === 'ER_DUP_ENTRY') {
                throw new UserAlreadyExistsError(user.email.getValue());
            }

            throw new DatabaseOperationError(error);
        }
    }

    async findUserByEmail(email: string): Promise<User | null> {
        const query = "SELECT * FROM users WHERE email = ?";
        const values = [email];

        try {
            const [rows] = await this.pool.execute<RowDataPacket[]>(query, values);
            if (rows.length === 0) {
                return null;
            }
            const row = rows[0];

            if(!row){
                throw new DatabaseOperationError("No se encontro el usuario");
            }
            
            const user: User = {
                id: Uuid.validate(row.id_user),
                name: row.name_user,
                email: Email.validated(row.email),
                password: Password.validated(row.password)
            };

            return user;

        } catch (error) {
            throw new DatabaseOperationError(error);
        }
    }
}