import { Request, Response, Router } from "express";
import { createController } from "../dependence";

const routerAuth = Router();

routerAuth.post(
    "/singin", 
    (req: Request, res: Response) => createController.run(req, res)
);

routerAuth.post(
    "/singup", 
    (req: Request, res: Response) => createController.run(req, res)
);

export default routerAuth;
