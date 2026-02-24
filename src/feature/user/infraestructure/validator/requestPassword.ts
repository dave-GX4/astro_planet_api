import { IsNotEmpty, IsString } from "class-validator";

export default class RequestPassword {
    @IsString()
    @IsNotEmpty()
    email!: string;

    @IsString()
    @IsNotEmpty()
    password!: string;
}