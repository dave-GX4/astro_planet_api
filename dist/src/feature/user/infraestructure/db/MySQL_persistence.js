"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MySQLPersistence = void 0;
const databaseError_1 = require("../errors/databaseError");
const existErrors_1 = require("../../domain/errors/existErrors");
const uuid_1 = __importDefault(require("../../domain/entity/valueObjects/uuid"));
const email_1 = __importDefault(require("../../domain/entity/valueObjects/email"));
const password_1 = __importDefault(require("../../domain/entity/valueObjects/password"));
const tags_1 = __importDefault(require("../../domain/entity/valueObjects/tags"));
class MySQLPersistence {
    constructor(pool) {
        this.pool = pool;
    }
    async findUserById(id) {
        const query = "SELECT * FROM users WHERE id_user = ?";
        const values = [id];
        const [rows] = await this.pool.execute(query, values);
        const row = rows[0];
        const user = {
            id: uuid_1.default.validate(row.id_user),
            name: row.name_user,
            email: email_1.default.validated(row.email),
            password: password_1.default.validated(row.password),
            image: row.image,
            tags: tags_1.default.validated(row.tags),
            constellation: row.constellation
        };
        return user;
    }
    async deleteUser(id) {
        const query = "DELETE FROM users WHERE id_user = ?";
        const values = [id];
        try {
            const [rows] = await this.pool.execute(query, values);
            if (rows.length === 0) {
                throw new existErrors_1.ExistError("No se pudo verificar tu entidad");
            }
            await this.pool.execute(query, values);
        }
        catch (error) {
            console.log(error);
            throw new databaseError_1.DatabaseError("Error al eliminar el usuario");
        }
    }
    async changePassword(email, password) {
        const query = "UPDATE users SET password = ? WHERE email = ?";
        const values = [password, email];
        try {
            const [result] = await this.pool.execute(query, values);
            if (result.affectedRows === 0) {
                throw new existErrors_1.ExistError("No se encontro el usuario");
            }
        }
        catch (error) {
            if (error instanceof existErrors_1.ExistError) {
                throw error;
            }
            console.log(error);
            throw new databaseError_1.DatabaseError("Error al cambiar la contraseña en base de datos");
        }
    }
    async findUserByEmail(email) {
        const query = "SELECT * FROM users WHERE email = ?";
        const values = [email];
        const [rows] = await this.pool.execute(query, values);
        if (rows.length === 0) {
            throw new existErrors_1.ExistError("No se pudo verificar tu entidad");
        }
        const row = rows[0];
        const user = {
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
    async update(id, name, email, tags, constellation) {
        const query = "UPDATE users SET name_user = ?, email = ?, tags = ?, constellation = ? WHERE id_user = ?";
        const values = [name, email, tags, constellation, id];
        try {
            const [result] = await this.pool.execute(query, values);
            if (result.affectedRows === 0) {
                throw new existErrors_1.ExistError("No se encontro el usuario");
            }
        }
        catch (error) {
            if (error instanceof existErrors_1.ExistError) {
                throw error;
            }
            console.log(error);
            throw new databaseError_1.DatabaseError("Error al actualizar el usuario en base de datos");
        }
    }
    async changeImage(id, image) {
        const query = "UPDATE users SET image = ? WHERE id_user = ?";
        const values = [image, id];
        try {
            const [result] = await this.pool.execute(query, values);
            if (result.affectedRows === 0) {
                throw new existErrors_1.ExistError("No se encontro el usuario");
            }
        }
        catch (error) {
            if (error instanceof existErrors_1.ExistError) {
                throw error;
            }
            console.log(error);
            throw new databaseError_1.DatabaseError("Error al cambiar la imagen en base de datos");
        }
    }
}
exports.MySQLPersistence = MySQLPersistence;
