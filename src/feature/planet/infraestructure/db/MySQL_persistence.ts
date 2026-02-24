import { Pool, RowDataPacket } from "mysql2/promise";
import PlanetRepository from "../../domain/planet_repository";
import Planet from "../../domain/entitie/planet";
import { DatabaseError } from "../errors/databaseError";
import { PlanetExistError } from "../errors/planetExistError";

export default class MySQLPersistence implements PlanetRepository {
    constructor(
        private readonly pool: Pool
    ) {}
    async addPlanet(planet: Planet): Promise<Planet> {
        const query = "INSERT INTO planets (id, name, description, image, category, typePlanet, radius, gravity, temperature, atmosphere, day_length, planet_number, moon_count) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";
        
        const values = [
            planet.id,
            planet.name,
            planet.description,
            planet.image,
            planet.category,
            planet.typePlanet,
            planet.radius,
            planet.gravity,
            planet.temperature,
            planet.atmosphere,
            planet.day_length,
            planet.planet_number,
            planet.moon_count,
        ];

        try {
            await this.pool.execute(query, values);

            return planet;

        } catch (error) {
            const mysqlError = error as { code?: string, message?: string };

            if (mysqlError.code === 'ER_DUP_ENTRY') {
                throw new PlanetExistError(planet.name);
            }

            throw new DatabaseError(mysqlError.message || "Error desconocido en la base de datos");
        }
    }

    async getAllPlanetsRandoms(): Promise<Planet[]> {
        const query = "SELECT * FROM planets ORDER BY RAND()";

        try {

            const [rows] = await this.pool.execute<RowDataPacket[]>(query);

            if (rows.length === 0) {
                throw new PlanetExistError("Planetas no encontrados");
            }

            const planets: Planet[] = rows.map(row => ({
                id: row.id,
                name: row.name,
                description: row.description,
                image: row.image,
                category: row.category,
                typePlanet: row.typePlanet,
                radius: row.radius,
                gravity: row.gravity,
                temperature: row.temperature,
                atmosphere: row.atmosphere,
                day_length: row.day_length,
                planet_number: row.planet_number,
                moon_count: row.moon_count
            }));

            return planets;

        } catch (error) {
            const errorMessage = error instanceof Error ? error.message : "Error desconocido al obtener planetas";
            throw new DatabaseError(errorMessage);
        }
    }

    async getPlanetById(id: string): Promise<Planet> {
        const query = "SELECT * FROM planets WHERE id = ?";
        const [rows] = await this.pool.execute<RowDataPacket[]>(query, [id]);

        if (rows.length === 0) {
            throw new PlanetExistError(`Planet with id ${id} not found`);
        }

        const row = rows[0];

        const planet: Planet = {
            id: row.id,
            name: row.name,
            description: row.description,
            image: row.image,
            category: row.category,
            typePlanet: row.typePlanet,
            radius: row.radius,
            gravity: row.gravity,
            temperature: row.temperature,
            atmosphere: row.atmosphere,
            day_length: row.day_length,
            planet_number: row.planet_number,
            moon_count: row.moon_count
        };

        return planet;
    }

    async getPlanetOfTheDay(): Promise<Planet> {
        const today = new Date();
        const seed = today.getFullYear() * 10000 + (today.getMonth() + 1) * 100 + today.getDate();

        const query = `SELECT * FROM planets ORDER BY RAND(${seed}) LIMIT 1`;

        try {
            const [rows] = await this.pool.query<RowDataPacket[]>(query); 

            if (rows.length === 0) {
                throw new PlanetExistError("Planeta del dia no encontrado");
            }

            const row = rows[0];

            const planet: Planet = {
                id: row.id,
                name: row.name,
                description: row.description,
                image: row.image,
                category: row.category,
                typePlanet: row.typePlanet,
                radius: row.radius,
                gravity: row.gravity,
                temperature: row.temperature,
                atmosphere: row.atmosphere,
                day_length: row.day_length,
                planet_number: row.planet_number,
                moon_count: row.moon_count
            };

            return planet;

        } catch (error) {
            const errorMessage = error instanceof Error ? error.message : "Error getting planet of the day";
            throw new DatabaseError(errorMessage);
        }
    }
}