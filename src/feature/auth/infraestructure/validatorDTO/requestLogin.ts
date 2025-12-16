import { IsNotEmpty, IsString } from "class-validator";

export default class RequestLogin {
    @IsString()
    @IsNotEmpty()
    email!: string;
    
    @IsString()
    @IsNotEmpty()
    password!: string;
}