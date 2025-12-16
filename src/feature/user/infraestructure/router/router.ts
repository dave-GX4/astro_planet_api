import { Request, Response, Router } from "express";
import { findUserByIdController } from "../dependence";

const routerUser = Router();

routerUser.get(
    "/user/:id", 
    (req: Request, res: Response) => findUserByIdController.run(req, res)
);

export default routerUser;
