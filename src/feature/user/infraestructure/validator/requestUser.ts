import { IsNotEmpty, IsString } from "class-validator";

export default class RequestUser {
    @IsString()
    @IsNotEmpty()
    id!: string;
}