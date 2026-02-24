import { Pool, RowDataPacket, ResultSetHeader } from "mysql2/promise";
import { DatabaseError } from "../errors/databaseError";
import { ExistError } from "../../domain/errors/existErrors";
import UserRepository from "../../domain/user_repository";
import User from "../../domain/entity/user";
import Uuid from "../../domain/entity/valueObjects/uuid";
import Email from "../../domain/entity/valueObjects/email";
import Password from "../../domain/entity/valueObjects/password";
import Tags from "../../domain/entity/valueObjects/tags";

export class MySQLPersistence implements UserRepository {
    constructor(
        private readonly pool: Pool
    ) { }

    async findUserById(id: string): Promise<User> {
        const query = "SELECT * FROM users WHERE id_user = ?";
        const values = [id];

        const [rows] = await this.pool.execute<RowDataPacket[]>(query, values);
        const row = rows[0];

        const user: User = {
            id: Uuid.validate(row.id_user),
            name: row.name_user,
            email: Email.validated(row.email),
            password: Password.validated(row.password),
            image: row.image,
            tags: Tags.validated(row.tags),
            constellation: row.constellation
        };

        return user;
    }

    async deleteUser(id: string): Promise<void> {
        const query = "DELETE FROM users WHERE id_user = ?";
        const values = [id];

        try {
            const [rows] = await this.pool.execute<RowDataPacket[]>(query, values);
            if (rows.length === 0) {
                throw new ExistError("No se pudo verificar tu entidad");
            }

            await this.pool.execute(query, values);
        } catch (error) {
            console.log(error);
            throw new DatabaseError("Error al eliminar el usuario");
        }
    }

    async changePassword(email: string, password: string): Promise<void> {
        const query = "UPDATE users SET password = ? WHERE email = ?";
        const values = [password, email];

        try {
            const [result] = await this.pool.execute<ResultSetHeader>(query, values);

            if (result.affectedRows === 0) {
                throw new ExistError("No se encontro el usuario");
            }

        } catch (error) {
            if (error instanceof ExistError) {
                throw error;
            }
            console.log(error);
            throw new DatabaseError("Error al cambiar la contraseña en base de datos");
        }
    }

    async findUserByEmail(email: string): Promise<User> {
        const query = "SELECT * FROM users WHERE email = ?";
        const values = [email];

        const [rows] = await this.pool.execute<RowDataPacket[]>(query, values);

        if (rows.length === 0) {
            throw new ExistError("No se pudo verificar tu entidad");
        }
        const row = rows[0];

        const user: User = {
            id: row.id_user,
            name: row.name_user,
            email: row.email,
            password: row.password,
            image: row.image,
            tags: row.tags,
            constellation: row.constellation
        };

        return user;
    }

    async update(id: string, name: string, email: string, tags: string[], constellation: string): Promise<void> {
        const query = "UPDATE users SET name_user = ?, email = ?, tags = ?, constellation = ? WHERE id_user = ?";
        const values = [name, email, tags, constellation, id];

        try {
            const [result] = await this.pool.execute<ResultSetHeader>(query, values);

            if (result.affectedRows === 0) {
                throw new ExistError("No se encontro el usuario");
            }

        } catch (error) {
            if (error instanceof ExistError) {
                throw error;
            }
            console.log(error);
            throw new DatabaseError("Error al actualizar el usuario en base de datos");
        }
    }

    async changeImage(id: string, image: string): Promise<void> {
        const query = "UPDATE users SET image = ? WHERE id_user = ?";
        const values = [image, id];

        try {
            const [result] = await this.pool.execute<ResultSetHeader>(query, values);

            if (result.affectedRows === 0) {
                throw new ExistError("No se encontro el usuario");
            }

        } catch (error) {
            if (error instanceof ExistError) {
                throw error;
            }
            console.log(error);
            throw new DatabaseError("Error al cambiar la imagen en base de datos");
        }
    }
}