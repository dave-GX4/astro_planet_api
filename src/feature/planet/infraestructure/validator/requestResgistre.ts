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
    image!: string;
    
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
    
    @IsNumber()
    @IsNotEmpty()
    day_length!: number;
    
    @IsNumber()
    @IsNotEmpty()
    planet_number!: number;
    
    @IsNumber()
    @IsNotEmpty()
    moon_count!: number;
}