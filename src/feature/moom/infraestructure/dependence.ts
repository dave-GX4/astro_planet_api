import pool from "../../../core/database_conexion";
import GetAllUseCase from "../aplication/usecases/getAll_usecase";
import GetAllByPlanetIdUseCase from "../aplication/usecases/getAllByPlanetId_usecase";
import GetOneUseCase from "../aplication/usecases/getOne_usecase";
import SaveUseCase from "../aplication/usecases/save_usecase";
import GetAllController from "./controllers/getAll_controller";
import { GetAllByPlanetIdController } from "./controllers/getAllByPlanetId_controller";
import GetOneController from "./controllers/getOne_constroller";
import SaveController from "./controllers/save_controller";
import MySQLPersistence from "./db/MySQL_persistence";
import UuidService from "./services/uuidService";

const moomRepository = new MySQLPersistence(pool);

const uuidService = new UuidService();

const getAllUseCase = new GetAllUseCase(moomRepository);
const saveUseCase = new SaveUseCase(moomRepository, uuidService);
const getAllByPlanetId = new GetAllByPlanetIdUseCase(moomRepository);
const getOne = new GetOneUseCase(moomRepository);

export const getAllController = new GetAllController(getAllUseCase);
export const saveController = new SaveController(saveUseCase);
export const getAllByPlanetIdController = new GetAllByPlanetIdController(getAllByPlanetId);
export const getOneController = new GetOneController(getOne);