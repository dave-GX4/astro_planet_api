"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const class_transformer_1 = require("class-transformer");
const requestLogin_1 = __importDefault(require("../validatorDTO/requestLogin"));
const class_validator_1 = require("class-validator");
const appError_1 = __importDefault(require("../errors/appError"));
const invalidError_1 = __importDefault(require("../../domain/errors/invalidError"));
const UserAlreadyExistsError_1 = __importDefault(require("../errors/UserAlreadyExistsError"));
class VerifyUserController {
    constructor(useCase) {
        this.useCase = useCase;
    }
    async run(req, res) {
        try {
            const dto = (0, class_transformer_1.plainToInstance)(requestLogin_1.default, req.body);
            const errors = await (0, class_validator_1.validate)(dto);
            if (errors.length > 0) {
                return res.status(400).json({
                    status: false,
                    message: "Error de validación en los datos enviados",
                    errors: errors.map(e => e.constraints)
                });
            }
            const result = await this.useCase.run(dto.email, dto.password);
            return res.status(200).json(result);
        }
        catch (error) {
            if (error instanceof appError_1.default) {
                return res.status(error.statusCode).json({
                    status: false,
                    message: error.message,
                });
            }
            else if (error instanceof invalidError_1.default) {
                return res.status(400).json({
                    status: false,
                    message: error.message,
                });
            }
            else if (error instanceof UserAlreadyExistsError_1.default) {
                return res.status(409).json({
                    status: false,
                    message: error.message,
                });
            }
            console.error("Error No Controlado:", error);
            return res.status(500).json({
                status: false,
                message: "Error interno inesperado en el servidor",
                details: error instanceof Error ? error.message : "Error desconocido"
            });
        }
    }
}
exports.default = VerifyUserController;
