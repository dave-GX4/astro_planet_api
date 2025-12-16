import { Pool, RowDataPacket } from "mysql2/promise";
import AuthRepository from "../../domain/auth_repository";
import UserAlreadyExistsError from "../errors/UserAlreadyExistsError";
import DatabaseOperationError from "../errors/DatabaseOperationError";
import User from "../../domain/entitie/user";

export default class MySQLPersistence implements AuthRepository {
    constructor(
        private readonly pool: Pool
    ) { }

    async createUser(user: User): Promise<User> {
        const query = "INSERT INTO users (id, name, email, password) VALUES (?, ?, ?, ?)";

        const values = [
            user.id.value,
            user.name,
            user.email,
            user.password
        ];

        try {
            await this.pool.execute(query, values);

            return user;

        } catch (error) {
            const mysqlError = error as { code?: string, message?: string };

            if (mysqlError.code === 'ER_DUP_ENTRY') {
                throw new UserAlreadyExistsError(user.email.value);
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

            const user: User = (
                row.id,
                row.name,
                row.email,
                row.password
            );

            return user;

        } catch (error) {
            throw new DatabaseOperationError(error);
        }
    }
}