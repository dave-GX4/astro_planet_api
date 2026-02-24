"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const class_transformer_1 = require("class-transformer");
const requestResgistre_1 = __importDefault(require("../validator/requestResgistre"));
const class_validator_1 = require("class-validator");
class CreatePlanetController {
    constructor(useCase) {
        this.useCase = useCase;
    }
    async run(request, response) {
        try {
            const dto = (0, class_transformer_1.plainToInstance)(requestResgistre_1.default, request.body);
            const errors = await (0, class_validator_1.validate)(dto);
            if (errors.length > 0) {
                return response.status(400).json({
                    status: false,
                    message: "Error de validación en los datos enviados",
                    errors: errors.map(e => e.constraints)
                });
            }
            const result = await this.useCase.run(dto.name, dto.description, dto.image, dto.category, dto.typePlanet, dto.radius, dto.gravity, dto.temperature, dto.atmosphere, dto.day_length, dto.planet_number, dto.moon_count);
            return response.status(200).json(result);
        }
        catch (error) {
            return response.status(500).json({
                status: false,
                message: "Error al crear el planeta",
                error: error
            });
        }
    }
}
exports.default = CreatePlanetController;
