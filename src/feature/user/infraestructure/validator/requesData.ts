import { IsArray, IsOptional, IsString, MinLength } from "class-validator";

export default class RequestData {
    @IsOptional()
    @IsString()
    @MinLength(3)
    name?: string;

    @IsOptional()
    @IsString()
    email?: string;

    @IsOptional()
    @IsArray()
    @IsString({ each: true })
    tags?: string[];

    @IsOptional()
    @IsString()
    constellation?: string;
}