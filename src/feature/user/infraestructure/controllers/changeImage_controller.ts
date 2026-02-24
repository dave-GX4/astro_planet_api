import { Request, Response } from "express";
import { plainToInstance } from "class-transformer";
import RequestImage from "../validator/requesImage";
import { validate } from "class-validator";
import ChangeImageUseCase from "../../application/usecases/changeImage_usecase";

export default class ChangeImageController {
    constructor(
        private readonly changeImageUseCase: ChangeImageUseCase
    ) {}

    async run(req: Request, res: Response) {
        try {
            const {id} = req.params;

            const dto = plainToInstance(RequestImage, req.body);

            const errors = await validate(dto);

            if (errors.length > 0) {
                return res.status(400).json({
                    status: false,
                    message: "Error de validación en los datos enviados",
                    errors: errors.map(e => e.constraints)
                });
            }

            const result = await this.changeImageUseCase.run(id, dto.image);

            return res.status(200).json(result);
        } catch (error) {
            
        }
    }   
}