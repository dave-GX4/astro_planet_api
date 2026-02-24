import { Request, Response } from "express";
import GetAllUseCase from "../../aplication/usecases/getAll_usecase";
import ExistError from "../../domain/errors/existError";
import DatabaseError from "../errors/databaseError";


export default class GetAllController {
    constructor(private readonly getAllUseCase: GetAllUseCase) {}

    async run(req: Request, res: Response) {
        try {
            const mooms = await this.getAllUseCase.run();
            return res.status(200).json(mooms);
        } catch (error) {
            if (error instanceof DatabaseError) {
                return res.status(500).json({ error: error.message });
            }

            if (error instanceof ExistError) {
                return res.status(404).json({ error: error.message });
            }

            if(error instanceof Error){
                return res.status(500).json({ error: error.message });
            }

            console.error(error);
        }
    }
}