"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createController = void 0;
const database_conexion_1 = __importDefault(require("../../../core/database_conexion"));
const createUser_usecase_1 = __importDefault(require("../application/usecases/createUser_usecase"));
const createUser_controller_1 = __importDefault(require("./controllers/createUser_controller"));
const MySQL_persistence_1 = __importDefault(require("./db/MySQL_persistence"));
const bcrypt_encrypt_service_1 = __importDefault(require("./services/bcrypt_encrypt_service"));
const uuidService_1 = __importDefault(require("./services/uuidService"));
const mysqlRepository = new MySQL_persistence_1.default(database_conexion_1.default);
const uuidServiceRepository = new uuidService_1.default();
const encryptServiceRepository = new bcrypt_encrypt_service_1.default();
const createUseCase = new createUser_usecase_1.default(mysqlRepository, uuidServiceRepository, encryptServiceRepository);
exports.createController = new createUser_controller_1.default(createUseCase);
