"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const class_transformer_1 = require("class-transformer");
const requestPlanet_1 = __importDefault(require("../validator/requestPlanet"));
const class_validator_1 = require("class-validator");
const planetExistError_1 = require("../errors/planetExistError");
class GetPlanetByIdController {
    constructor(useCase) {
        this.useCase = useCase;
    }
    async run(request, response) {
        try {
            const validator = (0, class_transformer_1.plainToInstance)(requestPlanet_1.default, request.params);
            const errors = await (0, class_validator_1.validate)(validator);
            if (errors.length > 0) {
                return response.status(400).json({
                    status: false,
                    message: "Error de validación en los datos enviados",
                    errors: errors.map(e => e.constraints)
                });
            }
            const result = await this.useCase.run(validator.id);
            return response.status(200).json(result);
        }
        catch (error) {
            if (error instanceof planetExistError_1.PlanetExistError) {
                return response.status(404).json({ error: error.message });
            }
            return response.status(500).json({
                status: false,
                message: "Error al obtener el planeta",
                error: error
            });
        }
    }
}
exports.default = GetPlanetByIdController;
