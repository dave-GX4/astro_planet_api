import { IsNotEmpty, IsNumber, IsString } from "class-validator";

export default class RequestRegister {
    @IsString()
    @IsNotEmpty()
    name!: string;
    
    @IsString()
    @IsNotEmpty()
    description!: string;
    
    @IsString()
    @IsNotEmpty()
    category!: string;
    
    @IsString()
    @IsNotEmpty()
    typePlanet!: string;
    
    @IsNumber()
    @IsNotEmpty()
    radius!: number;
    
    @IsNumber()
    @IsNotEmpty()
    gravity!: number;
    
    @IsNumber()
    @IsNotEmpty()
    temperature!: number;
    
    @IsString()
    @IsNotEmpty()
    atmosphere!: string;
}