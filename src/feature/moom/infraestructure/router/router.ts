import { Request, Response, Router } from "express";
import { getAllByPlanetIdController, getAllController, getOneController, saveController } from "../dependence";

const routerMoon = Router();

routerMoon.get(
    '/getAll', (req: Request, res: Response) => getAllController.run(req, res)
);

routerMoon.post(
    '/save', (req: Request, res: Response) => saveController.run(req, res)
);

routerMoon.get(
    '/getAllByPlanetId/:id', (req: Request, res: Response) => getAllByPlanetIdController.run(req, res)
);

routerMoon.get(
    '/getOne/:id', (req: Request, res: Response) => getOneController.run(req, res)
);

export default routerMoon;