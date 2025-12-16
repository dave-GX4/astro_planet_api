import { IsNotEmpty, IsString } from "class-validator";

export default class RequestPlanet {
    @IsString()
    @IsNotEmpty()
    id!: string;
}