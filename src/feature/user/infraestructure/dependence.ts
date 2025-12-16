import { MySQLPersistence } from "./db/MySQL_persistence";
import pool from "../../../core/database_conexion";
import FindUserByIdUseCase from "../application/usecases/findUserById_usecase";
import FindUserByIdController from "./controllers/findUserById_controller";

const mysqlPersistence = new MySQLPersistence(pool);

const findUserByIdUseCase = new FindUserByIdUseCase(mysqlPersistence);

export const findUserByIdController = new FindUserByIdController(findUserByIdUseCase);