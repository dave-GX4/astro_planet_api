import { Request, Response } from "express";
import GetAllByPlanetIdUseCase from "../../aplication/usecases/getAllByPlanetId_usecase";

export class GetAllByPlanetIdController {
    constructor(
        private readonly getAllByPlanetIdUseCase: GetAllByPlanetIdUseCase
    ){}

    async run(req: Request, res: Response) {
        try {
            console.log(req.params);
            const { id } = req.params;
            const mooms = await this.getAllByPlanetIdUseCase.run(id);
            console.log(mooms);
            return res.status(200).json(mooms);
        } catch (error) {
            const errorMessage = error instanceof Error ? error.message : "Error desconocido al obtener mooms";
            return res.status(500).json({ error: errorMessage });
        }
    }
}