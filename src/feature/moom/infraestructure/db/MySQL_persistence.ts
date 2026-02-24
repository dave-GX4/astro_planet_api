import { Pool, RowDataPacket } from "mysql2/promise";
import MoomRepository from "../../domain/moom_repository";
import Moom from "../../domain/entitie/moom";
import DatabaseError from "../errors/databaseError";
import ExistError from "../../domain/errors/existError";

export default class MySQLPersistence implements MoomRepository {
    constructor(private readonly pool : Pool ){}
    async getAllByPlanetId(id: string): Promise<Moom[] | null> {
        const query = "SELECT * FROM mooms WHERE planetId = ? ORDER BY RAND()";

        try {
            const [rows] = await this.pool.execute<RowDataPacket[]>(query, [id]);

            if (rows.length === 0) return null;

            return rows.map(row => ({
                id: row.id,
                name: row.name,
                image: row.image,
                category: row.category,
                typeMoom: row.typeMoom,
                planetOrbit: row.planetOrbit,
                description: row.description,
                radius: row.radius,
                gravity: row.gravity,
                temperature: row.temperature,
                atmosphere: row.atmosphere,
                planetId: row.planetId
            }));

        } catch (error) {
            const errorMessage = error instanceof Error ? error.message : "Error desconocido al obtener lunas";
            throw new DatabaseError(errorMessage);
        }
    }

    async save(moom: Moom): Promise<void> {
        const query = "INSERT INTO mooms (id, name, image, category, typeMoom, planetOrbit, description, radius, gravity, temperature, atmosphere, planetId) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";

        try {
            await this.pool.execute(query, [
                moom.id,
                moom.name,
                moom.image,
                moom.category,
                moom.typeMoom,
                moom.planetOrbit,
                moom.description,
                moom.radius,
                moom.gravity,
                moom.temperature,
                moom.atmosphere,
                moom.planetId
            ]);
        } catch (error) {
            const mysqlError = error as { code?: string, message?: string };
            
            if (mysqlError.code === 'ER_DUP_ENTRY') {
                throw new ExistError("Luna ya existente");
            }

            const errorMessage = error instanceof Error ? error.message : "Error desconocido al guardar moom";
            throw new DatabaseError(errorMessage);
        }
    }

    async getAll(): Promise<Moom[]> {
        const query = "SELECT * FROM mooms ORDER BY RAND()";

        try {
        
            const [rows] = await this.pool.execute<RowDataPacket[]>(query);

            if (rows.length === 0) {
                throw new ExistError("Lunas no encontrados");
            }

            const mooms: Moom[] = rows.map(row => ({
                id: row.id,
                name: row.name,
                image: row.image,
                category: row.category,
                typeMoom: row.typeMoom,
                planetOrbit: row.planetOrbit,
                description: row.description,
                radius: row.radius,
                gravity: row.gravity,
                temperature: row.temperature,
                atmosphere: row.atmosphere,
                planetId: row.planetId
            }));

            return mooms;

        } catch (error) {
            throw new DatabaseError("Error desconocido al obtener lunas");
        }
    }

    async getOne(id: string): Promise<Moom> {
        const query = "SELECT * FROM mooms WHERE id = ?";

        try {
            const [rows] = await this.pool.execute<RowDataPacket[]>(query, [id]);

            const row = rows[0];
            console.log(row);
            if (!row) {
                throw new ExistError("Luna no encontrada");
            }

            const moom: Moom ={
                id: row.id,
                name: row.name,
                image: row.image,
                category: row.category,
                typeMoom: row.typeMoom,
                planetOrbit: row.planetOrbit,
                description: row.description,
                radius: row.radius,
                gravity: row.gravity,
                temperature: row.temperature,
                atmosphere: row.atmosphere,
                planetId: row.planetId
            };
            console.log(moom);

            return moom;
        } catch (error) {
            const errorMessage = error instanceof Error ? error.message : "Error desconocido al obtener luna";
            throw new DatabaseError(errorMessage);
        }
    }
}