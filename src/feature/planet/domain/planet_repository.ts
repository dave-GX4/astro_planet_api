import Planet from "./entitie/planet";

export default interface PlanetRepository {
    addPlanet(planet: Planet): Promise<Planet>;
    getAllPlanetsRandoms(): Promise<Planet[]>;
    getPlanetById(id: string): Promise<Planet>;
    getPlanetOfTheDay(): Promise<Planet>; 
}