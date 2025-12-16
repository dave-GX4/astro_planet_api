import { Pool, RowDataPacket } from "mysql2/promise";
import UserRepository from "../../domain/user_repository";
import { DatabaseError } from "../errors/databaseError";
import User from "../../domain/entity/user";

export class MySQLPersistence implements UserRepository {
    constructor(
        private readonly pool: Pool
    ) { }

    async findUserById(id: string): Promise<User> {
        const query = "SELECT * FROM users WHERE id = ?";
        const values = [id];
        
        const [rows] = await this.pool.execute<RowDataPacket[]>(query, values);
        
        if (rows.length === 0) {
            throw new DatabaseError("User not found");
        }
        const row = rows[0];

        const user: User = (
            row.id,
            row.name,
            row.email,
            row.password
        );

        return user;
    }
}