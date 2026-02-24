"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const resquestRegistre_1 = __importDefault(require("../validatorDTO/resquestRegistre"));
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const appError_1 = __importDefault(require("../errors/appError"));
const invalidError_1 = __importDefault(require("../../domain/errors/invalidError"));
class CreateUserController {
    constructor(createUseCase) {
        this.createUseCase = createUseCase;
    }
    async run(req, res) {
        try {
            const dto = (0, class_transformer_1.plainToInstance)(resquestRegistre_1.default, req.body);
            const errors = await (0, class_validator_1.validate)(dto);
            if (errors.length > 0) {
                return res.status(400).json({
                    status: false,
                    message: "Error de validación en los datos enviados",
                    errors: errors.map(e => e.constraints)
                });
            }
            const result = await this.createUseCase.run(dto.name, dto.email, dto.password);
            return res.status(201).json(result);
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
            console.error("Error No Controlado:", error);
            return res.status(500).json({
                status: false,
                message: "Error interno inesperado en el servidor",
                details: error instanceof Error ? error.message : "Error desconocido"
            });
        }
    }
}
exports.default = CreateUserController;
