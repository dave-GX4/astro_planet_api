import pool from "../../../core/database_conexion";
import CreateUserUseCase from "../application/usecases/createUser_usecase";
import CreateUserController from "./controllers/createUser_controller";
import MySQLPersistence from "./db/MySQL_persistence";
import BcryptEncryptService from "./services/bcrypt_encrypt_service";
import UuidService from "./services/uuidService";

const mysqlRepository = new MySQLPersistence(pool);

const uuidServiceRepository = new UuidService();

const encryptServiceRepository = new BcryptEncryptService();

const createUseCase = new CreateUserUseCase(mysqlRepository, uuidServiceRepository, encryptServiceRepository);

export const createController = new CreateUserController(createUseCase);