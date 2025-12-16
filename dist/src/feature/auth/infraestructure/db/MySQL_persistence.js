"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const UserAlreadyExistsError_1 = __importDefault(require("../errors/UserAlreadyExistsError"));
const DatabaseOperationError_1 = __importDefault(require("../errors/DatabaseOperationError"));
class MySQLPersistence {
    constructor(pool) {
        this.pool = pool;
    }
    async createUser(user) {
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
        }
        catch (error) {
            const mysqlError = error;
            if (mysqlError.code === 'ER_DUP_ENTRY') {
                throw new UserAlreadyExistsError_1.default(user.email.value);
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
            const user = (row.id,
                row.name,
                row.email,
                row.password);
            return user;
        }
        catch (error) {
            throw new DatabaseOperationError_1.default(error);
        }
    }
}
exports.default = MySQLPersistence;
