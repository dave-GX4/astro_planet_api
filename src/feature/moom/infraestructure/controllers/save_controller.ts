import { Request, Response } from "express";
import SaveUseCase from "../../aplication/usecases/save_usecase";

export default class SaveController {
    constructor(private readonly saveUseCase: SaveUseCase) {}

    async run(req: Request, res: Response) {
        try {
            const moom = await this.saveUseCase.run(req.body);
            return res.status(201).json(moom);
        } catch (error) {

            console.log(error);
            const errorMessage = error instanceof Error ? error.message : "Error desconocido al guardar moom";
            return res.status(500).json({ error: errorMessage });
        }
    }
}