"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MySQLPersistence = void 0;
const databaseError_1 = require("../errors/databaseError");
class MySQLPersistence {
    constructor(pool) {
        this.pool = pool;
    }
    async findUserById(id) {
        const query = "SELECT * FROM users WHERE id = ?";
        const values = [id];
        const [rows] = await this.pool.execute(query, values);
        if (rows.length === 0) {
            throw new databaseError_1.DatabaseError("User not found");
        }
        const row = rows[0];
        const user = (row.id,
            row.name,
            row.email,
            row.password);
        return user;
    }
}
exports.MySQLPersistence = MySQLPersistence;
