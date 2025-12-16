import { Request, Response, Router } from "express";
import { createPlanetController, getAllPlanetsController, getPlanetByIdController, getPlanetOfTheDayController } from "../depencence";

const routerPlanet = Router();

routerPlanet.post(
    '/create', 
    (req: Request, res: Response) => createPlanetController.run(req, res)
);

routerPlanet.get(
    '/all', 
    (req: Request, res: Response) => getAllPlanetsController.run(req, res)
);

routerPlanet.get(
    '/:id', 
    (req: Request, res: Response) => getPlanetByIdController.run(req, res)
);

routerPlanet.get(
    '/of-the-day', 
    (req: Request, res: Response) => getPlanetOfTheDayController.run(req, res)
);

export default routerPlanet;
