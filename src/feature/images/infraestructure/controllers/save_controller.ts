import { Request, Response } from "express";
import SaveUsecase from "../../application/usecases/save_usecase";

export default class SaveController {
    constructor(private readonly usecase: SaveUsecase) {}

    async handle(request: Request, response: Response) {
        try {
            const { url } = request.body;
            const result = await this.usecase.run(url);
            return response.json(result);
        } catch (error) {
            return response.status(500).json({ error: 'Internal Server Error' });
        }
    }
}