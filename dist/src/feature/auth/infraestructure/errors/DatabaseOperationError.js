"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const appError_1 = __importDefault(require("./appError"));
class DatabaseOperationError extends appError_1.default {
    constructor(originalError) {
        console.error("DB ERROR DETAILS:", originalError);
        super("Error interno al procesar la solicitud en base de datos", 500);
    }
}
exports.default = DatabaseOperationError;
