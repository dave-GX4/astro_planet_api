export class PlanetAlreadyExistsError extends Error {
    constructor(message: string) {
        super(message);
        this.name = "PlanetAlreadyExistsError";
    }
}