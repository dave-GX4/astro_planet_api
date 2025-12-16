"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const databaseError_1 = require("../errors/databaseError");
const existError_1 = require("../errors/existError");
class MySQLPersistence {
    constructor(pool) {
        this.pool = pool;
    }
    async addPlanet(planet) {
        const query = "INSERT INTO users (id, name, description, category, typePlanet, radius, gravity, temperature, atmosphere) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)";
        const values = [
            planet.id,
            planet.name,
            planet.description,
            planet.category,
            planet.typePlanet,
            planet.radius,
            planet.gravity,
            planet.temperature,
            planet.atmosphere
        ];
        try {
            await this.pool.execute(query, values);
            return planet;
        }
        catch (error) {
            const mysqlError = error;
            if (mysqlError.code === 'ER_DUP_ENTRY') {
                throw new existError_1.PlanetAlreadyExistsError(planet.name);
            }
            throw new databaseError_1.DatabaseError(mysqlError.message || "Error desconocido en la base de datos");
        }
    }
    async getAllPlanetsRandoms() {
        const query = "SELECT * FROM planets ORDER BY RAND()";
        try {
            const [rows] = await this.pool.execute(query);
            const planets = rows.map(row => ({
                id: row.id,
                name: row.name,
                description: row.description,
                category: row.category,
                typePlanet: row.typePlanet,
                radius: row.radius,
                gravity: row.gravity,
                temperature: row.temperature,
                atmosphere: row.atmosphere
            }));
            return planets;
        }
        catch (error) {
            const errorMessage = error instanceof Error ? error.message : "Error desconocido al obtener planetas";
            throw new databaseError_1.DatabaseError(errorMessage);
        }
    }
    async getPlanetById(id) {
        const query = "SELECT * FROM planets WHERE id = ?";
        const [rows] = await this.pool.execute(query, [id]);
        if (rows.length === 0) {
            throw new Error(`Planet with id ${id} not found`);
        }
        const row = rows[0];
        const planet = {
            id: row.id,
            name: row.name,
            description: row.description,
            category: row.category,
            typePlanet: row.typePlanet,
            radius: row.radius,
            gravity: row.gravity,
            temperature: row.temperature,
            atmosphere: row.atmosphere
        };
        return planet;
    }
    async getPlanetOfTheDay() {
        const today = new Date();
        const seed = today.getFullYear() * 10000 + (today.getMonth() + 1) * 100 + today.getDate();
        const query = "SELECT * FROM planets ORDER BY RAND(?) LIMIT 1";
        try {
            const [rows] = await this.pool.execute(query, [seed]);
            if (rows.length === 0) {
                throw new Error("No planets available for recommendation");
            }
            const row = rows[0];
            const planet = {
                id: row.id,
                name: row.name,
                description: row.description,
                category: row.category,
                typePlanet: row.typePlanet,
                radius: row.radius,
                gravity: row.gravity,
                temperature: row.temperature,
                atmosphere: row.atmosphere
            };
            return planet;
        }
        catch (error) {
            const errorMessage = error instanceof Error ? error.message : "Error getting planet of the day";
            throw new databaseError_1.DatabaseError(errorMessage);
        }
    }
}
exports.default = MySQLPersistence;
