"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const appError_1 = __importDefault(require("./appError"));
class UserAlreadyExistsError extends appError_1.default {
    constructor(email) {
        super(`El email ${email} ya está registrado`, 409);
    }
}
exports.default = UserAlreadyExistsError;
