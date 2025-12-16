import pool from "../../../core/database_conexion";
import CreatePlanetUseCase from "../application/usecase/createPlanet_usecase";
import GetAllPlanetsUseCase from "../application/usecase/getAllPlanets_usecase";
import GetPlanetByIdUseCase from "../application/usecase/getPlanetById_usecase";
import GetPlanetOfTheDayUseCase from "../application/usecase/getPlanetOfTheDay_usecase";
import CreatePlanetController from "./controller/createPlanet_controller";
import GetAllPlanetController from "./controller/getAllPlanet_controller";
import GetPlanetByIdController from "./controller/getPlanetById_controller";
import GetPlanetOfTheDayController from "./controller/getPlanetOfTheDay_controller";
import MySQLPersistence from "./db/MySQL_persistence";
import UuidService from "./service/uuidService";

const persistence = new MySQLPersistence(pool);
const serviceUuid = new UuidService();

const createPlanetusecase = new CreatePlanetUseCase(persistence, serviceUuid);

const getAllPlanetsusecase = new GetAllPlanetsUseCase(persistence);

const getPlanetByIdusecase = new GetPlanetByIdUseCase(persistence);

const getPlanetOfTheDayusecase = new GetPlanetOfTheDayUseCase(persistence);

export const createPlanetController = new CreatePlanetController(createPlanetusecase);

export const getAllPlanetsController = new GetAllPlanetController(getAllPlanetsusecase);

export const getPlanetByIdController = new GetPlanetByIdController(getPlanetByIdusecase);

export const getPlanetOfTheDayController = new GetPlanetOfTheDayController(getPlanetOfTheDayusecase);
