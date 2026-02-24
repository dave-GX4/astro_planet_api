export class PlanetExistError extends Error {
    constructor(message: string) {
        super(message);
        this.name = "PlanetExistsError";
    }
}