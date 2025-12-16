import pool from "../../../core/database_conexion";
import CreateUserUseCase from "../application/usecases/createUser_usecase";
import VerifyUserUseCase from "../application/usecases/verifyUser_usecase";
import CreateUserController from "./controllers/createUser_controller";
import VerifyUserController from "./controllers/verifyUser_controller";
import MySQLPersistence from "./db/MySQL_persistence";
import BcryptEncryptService from "./services/bcrypt_encrypt_service";
import UuidService from "./services/uuidService";

const mysqlRepository = new MySQLPersistence(pool);

const uuidServiceRepository = new UuidService();

const encryptService = new BcryptEncryptService();

const createUseCase = new CreateUserUseCase(mysqlRepository, uuidServiceRepository, encryptService);

const verifyUserUseCase = new VerifyUserUseCase(mysqlRepository, encryptService);

export const verifyController = new VerifyUserController(verifyUserUseCase);

export const createController = new CreateUserController(createUseCase);