"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.findUserByIdController = void 0;
const MySQL_persistence_1 = require("./db/MySQL_persistence");
const database_conexion_1 = __importDefault(require("../../../core/database_conexion"));
const findUserById_usecase_1 = __importDefault(require("../application/usecases/findUserById_usecase"));
const findUserById_controller_1 = __importDefault(require("./controllers/findUserById_controller"));
const mysqlPersistence = new MySQL_persistence_1.MySQLPersistence(database_conexion_1.default);
const findUserByIdUseCase = new findUserById_usecase_1.default(mysqlPersistence);
exports.findUserByIdController = new findUserById_controller_1.default(findUserByIdUseCase);
