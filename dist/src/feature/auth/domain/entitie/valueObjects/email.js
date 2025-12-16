"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Email {
    constructor(value) {
        this.value = value;
    }
    static isValid(value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            throw new Error('Invalid email');
        }
        return new Email(value);
    }
}
exports.default = Email;
