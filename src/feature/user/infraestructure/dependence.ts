import { MySQLPersistence } from "./db/MySQL_persistence";
import pool from "../../../core/database_conexion";
import FindUserByIdUseCase from "../application/usecases/findUserById_usecase";
import FindUserByIdController from "./controllers/findUserById_controller";
import DeleteUserUseCase from "../application/usecases/deleteUser_usecase";
import DeleteUserController from "./controllers/deleteUser_controller";
import UpdateUserUseCase from "../application/usecases/updateUser_usecase";
import UpdateUserController from "./controllers/updateUser_constroller";
import ChangePasswordUseCase from "../application/usecases/changePassword_usecase";
import ChangePasswordController from "./controllers/changePassword_controller";
import ChangeImageUseCase from "../application/usecases/changeImage_usecase";
import ChangeImageController from "./controllers/changeImage_controller";

const mysqlPersistence = new MySQLPersistence(pool);

const findUserByIdUseCase = new FindUserByIdUseCase(mysqlPersistence);
const deleteUserUseCase = new DeleteUserUseCase(mysqlPersistence);
const updateUserUseCase = new UpdateUserUseCase(mysqlPersistence);
const changePasswordUseCase = new ChangePasswordUseCase(mysqlPersistence);
const changeImageUseCase = new ChangeImageUseCase(mysqlPersistence);

export const findUserByIdController = new FindUserByIdController(findUserByIdUseCase);
export const deleteUserController = new DeleteUserController(deleteUserUseCase);
export const updateUserController = new UpdateUserController(updateUserUseCase);
export const changePasswordController = new ChangePasswordController(changePasswordUseCase);
export const changeImageController = new ChangeImageController(changeImageUseCase);