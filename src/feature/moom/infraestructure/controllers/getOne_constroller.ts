import { Request, Response } from "express";
import GetOneUseCase from "../../aplication/usecases/getOne_usecase";
import ExistError from "../../domain/errors/existError";
import DatabaseError from "../errors/databaseError";

export default class GetOneController {
    constructor(private readonly getOneUseCase: GetOneUseCase) {}
    
    async run(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const moom = await this.getOneUseCase.run(id);
            return res.json(moom);
        } catch (error) {
            if(error instanceof DatabaseError){
                return res.status(500).json({
                    message: 'Error al obtener la luna',
                });
            }

            if(error instanceof ExistError){
                return res.status(404).json({
                    error: error.message,
                    message: 'Luna no encontrada'
                });
            }

            if(error instanceof Error){
                return res.status(500).json({
                    error: error.message,
                    message: 'Error al obtener la luna'
                });
            }

            console.error(error);
        }
    }
}