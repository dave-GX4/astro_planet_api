import { Request, Response } from "express";
import GetAllUsecase from "../../application/usecases/getAll_usecase";

class GetAllController {
    constructor(private readonly usecase: GetAllUsecase) {}

    async handle(request: Request, response: Response) {
        try {
            const images = await this.usecase.run();
            return response.json(images);
        } catch (error) {
            return response.status(500).json({ error: 'Internal Server Error' });
        }
    }
}