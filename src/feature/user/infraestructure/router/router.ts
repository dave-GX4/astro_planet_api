import { Request, Response, Router } from "express";
import { changeImageController, changePasswordController, deleteUserController, findUserByIdController, updateUserController } from "../dependence";

const routerUser = Router();

routerUser.get(
    "/get/:id", 
    (req: Request, res: Response) => findUserByIdController.run(req, res)
);

routerUser.delete(
    "/delete/:id", 
    (req: Request, res: Response) => deleteUserController.run(req, res)
);

routerUser.patch(
    "/update/:id", 
    (req: Request, res: Response) => updateUserController.run(req, res)
);

routerUser.patch(
    "/changePassword", 
    (req: Request, res: Response) => changePasswordController.run(req, res)
);

routerUser.patch(
    "/changePassword/:id", 
    (req: Request, res: Response) => changePasswordController.run(req, res)
);

routerUser.patch(
    "/changeImage/:id", 
    (req: Request, res: Response) => changeImageController.run(req, res)
);

export default routerUser;
