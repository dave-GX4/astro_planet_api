"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const requestId_1 = __importDefault(require("../validator/requestId"));
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const invalidError_1 = __importDefault(require("../../domain/errors/invalidError"));
const existErrors_1 = require("../../domain/errors/existErrors");
class FindUserByIdController {
    constructor(useCase) {
        this.useCase = useCase;
    }
    async run(req, res) {
        try {
            if (!req.params) {
                return res.status(400).json({ message: "No parameters found" });
            }
            const dto = (0, class_transformer_1.plainToInstance)(requestId_1.default, req.params);
            const errors = await (0, class_validator_1.validate)(dto);
            if (errors.length > 0) {
                return res.status(400).json({
                    status: false,
                    message: "Error de validación en los datos enviados",
                    errors: errors.map(e => e.constraints)
                });
            }
            const result = await this.useCase.run(dto.id);
            return res.status(200).json(result);
        }
        catch (error) {
            if (error instanceof invalidError_1.default) {
                return res.status(400).json({
                    status: false,
                    message: error.message,
                });
            }
            else if (error instanceof existErrors_1.ExistError) {
                return res.status(404).json({
                    status: false,
                    message: error.message,
                });
            }
            console.log(error);
            return res.status(500).json({
                status: false,
                message: "Error al buscar el usuario",
                error: error
            });
        }
    }
}
exports.default = FindUserByIdController;
