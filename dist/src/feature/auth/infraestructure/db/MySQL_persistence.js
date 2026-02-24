"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const UserAlreadyExistsError_1 = __importDefault(require("../errors/UserAlreadyExistsError"));
const DatabaseOperationError_1 = __importDefault(require("../errors/DatabaseOperationError"));
const uuid_1 = __importDefault(require("../../domain/entitie/valueObjects/uuid"));
const email_1 = __importDefault(require("../../domain/entitie/valueObjects/email"));
const password_1 = __importDefault(require("../../domain/entitie/valueObjects/password"));
class MySQLPersistence {
    constructor(pool) {
        this.pool = pool;
    }
    async createUser(user) {
        const query = "INSERT INTO users (id_user, name_user, email, password) VALUES (?, ?, ?, ?)";
        const values = [
            user.id.getValue(),
            user.name,
            user.email.getValue(),
            user.password.getValue()
        ];
        try {
            await this.pool.execute(query, values);
        }
        catch (error) {
            const mysqlError = error;
            if (mysqlError.code === 'ER_DUP_ENTRY') {
                throw new UserAlreadyExistsError_1.default(user.email.getValue());
            }
            throw new DatabaseOperationError_1.default(error);
        }
    }
    async findUserByEmail(email) {
        const query = "SELECT * FROM users WHERE email = ?";
        const values = [email];
        try {
            const [rows] = await this.pool.execute(query, values);
            if (rows.length === 0) {
                return null;
            }
            const row = rows[0];
            if (!row) {
                throw new DatabaseOperationError_1.default("No se encontro el usuario");
            }
            const user = {
                id: uuid_1.default.validate(row.id_user),
                name: row.name_user,
                email: email_1.default.validated(row.email),
                password: password_1.default.validated(row.password)
            };
            return user;
        }
        catch (error) {
            throw new DatabaseOperationError_1.default(error);
        }
    }
}
exports.default = MySQLPersistence;
