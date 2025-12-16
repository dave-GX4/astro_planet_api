"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PlanetAlreadyExistsError = void 0;
class PlanetAlreadyExistsError extends Error {
    constructor(message) {
        super(message);
        this.name = "PlanetAlreadyExistsError";
    }
}
exports.PlanetAlreadyExistsError = PlanetAlreadyExistsError;
