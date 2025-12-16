import { IsEmail, IsNotEmpty, IsString, MinLength } from "class-validator";

export default class UserDTO {
    @IsString()
    @IsNotEmpty()
    name!: string;
    
    @IsString()
    @IsEmail()
    @IsNotEmpty()
    email!: string;

    @IsString()
    @IsNotEmpty()
    @MinLength(10)
    password!: string;
}