export class ExistError extends Error {
    constructor(message: string) {
        super(message);
        this.name = "No encontrado";
    }
}