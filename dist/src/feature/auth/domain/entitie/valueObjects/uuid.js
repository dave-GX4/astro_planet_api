"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const invalidError_1 = __importDefault(require("../../errors/invalidError"));
class Uuid {
    constructor(value) {
        this.value = value;
    }
    static validate(value) {
        const regex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
        if (!regex.test(value)) {
            throw new invalidError_1.default('Invalid UUID');
        }
        return new Uuid(value);
    }
    getValue() {
        return this.value;
    }
}
exports.default = Uuid;
